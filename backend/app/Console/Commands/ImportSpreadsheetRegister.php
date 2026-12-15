<?php

namespace App\Console\Commands;

use App\Models\ServiceSubmission;
use Carbon\Carbon;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

final class ImportSpreadsheetRegister extends Command
{
    protected $signature = 'app:import-register
        {file : CSV file exported from the Register Permohonan sheet}';

    protected $description = 'Import the Google Sheets register into MySQL';

    public function handle(): int
    {
        $file = (string) $this->argument('file');
        if (! is_file($file) || ! is_readable($file)) {
            $this->error('CSV file does not exist or cannot be read.');

            return self::FAILURE;
        }

        $handle = fopen($file, 'r');
        if ($handle === false) {
            $this->error('CSV file could not be opened.');

            return self::FAILURE;
        }

        $imported = 0;
        $updated = 0;

        DB::transaction(function () use ($handle, &$imported, &$updated): void {
            $headerFound = false;
            $format = null;

            while (($row = fgetcsv($handle)) !== false) {
                if ($format === null) {
                    if (isset($row[1]) && str_starts_with($row[1], 'FKI-DIY-')) {
                        $format = 'fki';
                    } elseif (isset($row[1]) && str_starts_with($row[1], 'REG/BPKI-DIY/')) {
                        $format = 'reg';
                    } elseif (isset($row[12]) && str_contains($row[12], 'No. Permohonan DJKI')) {
                        $format = 'fki';
                        $headerFound = true;

                        continue;
                    } elseif (isset($row[1]) && str_contains($row[1], 'No. Registrasi')) {
                        $format = $format ?? 'reg';
                        $headerFound = true;

                        continue;
                    } elseif (isset($row[12]) && str_contains($row[12], 'Nama Objek')) {
                        $format = 'fki';
                        $headerFound = true;

                        continue;
                    }
                }

                if (! $headerFound) {
                    if (($row[0] ?? '') === '' && isset($row[1]) && str_contains($row[1], 'No. Registrasi')) {
                        $headerFound = true;
                    } elseif ($format === 'reg' && isset($row[1]) && str_starts_with($row[1], 'REG/BPKI-DIY/')) {
                        [$importedDelta, $updatedDelta] = $this->importRow($row);
                        $imported += $importedDelta;
                        $updated += $updatedDelta;
                    } elseif ($format === 'fki' && isset($row[1]) && str_starts_with($row[1], 'FKI-DIY-')) {
                        [$importedDelta, $updatedDelta] = $this->importFkiRow($row);
                        $imported += $importedDelta;
                        $updated += $updatedDelta;
                    }

                    continue;
                }

                if (! isset($row[1])) {
                    continue;
                }

                [$importedDelta, $updatedDelta] = $format === 'fki'
                    ? $this->importFkiRow($row)
                    : $this->importRow($row);
                $imported += $importedDelta;
                $updated += $updatedDelta;
            }
        });

        fclose($handle);

        $this->info("Register import completed: {$imported} added, {$updated} updated.");

        return self::SUCCESS;
    }

    private function importRow(array $row): array
    {
        $reference = trim($row[1] ?? '');
        $entryDate = $this->parseDate($row[2] ?? '');
        $applicant = trim($row[3] ?? '');
        $nik = trim($row[4] ?? '');
        $phone = trim($row[5] ?? '');
        $organization = trim($row[6] ?? '');
        $sector = trim($row[7] ?? '');
        $region = trim($row[8] ?? '');
        $kind = trim($row[9] ?? '');
        $title = trim($row[10] ?? '');
        $ipClass = trim($row[11] ?? '');
        $documentStatus = trim($row[12] ?? '');
        $verifier = trim($row[13] ?? '');
        $recommendationStatus = trim($row[14] ?? '');
        $recommendationNumber = trim($row[15] ?? '');
        $recommendationDate = $this->parseDate($row[16] ?? '');
        $note = trim($row[17] ?? '');

        $status = match ($recommendationStatus) {
            'Rekomendasi Terbit' => 'Disetujui',
            'Perlu Perbaikan' => 'Perlu perbaikan',
            'Dalam Proses' => 'Dalam proses',
            default => 'Menunggu verifikasi',
        };

        $payload = [
            'nik' => $nik,
            'organization' => $organization,
            'business_sector' => $sector,
            'region' => $region,
            'kind' => $kind,
            'ip_class' => $ipClass,
            'document_status' => $documentStatus,
            'verifier_name' => $verifier,
            'recommendation_status' => $recommendationStatus,
            'recommendation_number' => $recommendationNumber,
            'recommendation_date' => $recommendationDate?->format('Y-m-d'),
            'imported_from' => 'Google Sheets register',
        ];

        $submission = ServiceSubmission::query()->where('reference', $reference)->first();
        $imported = $submission === null ? 1 : 0;
        $updated = $submission !== null ? 1 : 0;

        if ($submission === null) {
            $submission = new ServiceSubmission;
        }

        $submission->fill([
            'reference' => $reference,
            'type' => 'HKI',
            'status' => $status,
            'applicant' => $applicant,
            'email' => '',
            'phone' => $phone,
            'title' => $title,
            'payload' => $payload,
            'note' => $note,
        ]);

        $submission->save();

        if ($entryDate) {
            $submission->timestamps = false;
            $submission->forceFill([
                'created_at' => $entryDate,
                'updated_at' => $recommendationDate ?? $entryDate,
            ])->save();
            $submission->timestamps = true;
        }

        if (! $submission->history()->where('status', $status)->exists()) {
            $submission->history()->create([
                'status' => $status,
                'note' => $note ?: 'Data diimpor dari register Google Sheets.',
            ]);
        }

        return [$imported, $updated];
    }

    private function importFkiRow(array $row): array
    {
        $reference = trim($row[1] ?? '');
        if (! str_starts_with($reference, 'FKI-DIY-')) {
            return [0, 0];
        }

        $entryDate = $this->parseDate($row[2] ?? '');
        $applicant = trim($row[3] ?? '');
        $organization = trim($row[4] ?? '');
        $region = trim($row[5] ?? '');
        $sector = trim($row[6] ?? '');
        $kind = trim($row[7] ?? '');
        $title = trim($row[8] ?? '');
        $ipClass = trim($row[9] ?? '');
        $documentStatus = trim($row[10] ?? '');
        $followUpStatus = trim($row[11] ?? '');
        $djkiNumber = trim($row[12] ?? '');
        $verifier = trim($row[13] ?? '');
        $note = trim($row[14] ?? '');

        $status = match ($followUpStatus) {
            'Sertifikat Terbit', 'Didaftarkan DJKI' => 'Disetujui',
            'Proses Verifikasi', 'Penelusuran DJKI' => 'Dalam proses',
            default => $documentStatus === 'Revisi Berkas' ? 'Perlu perbaikan' : 'Menunggu verifikasi',
        };

        $payload = [
            'organization' => $organization,
            'business_sector' => $sector,
            'region' => $region,
            'kind' => $kind,
            'ip_class' => $ipClass,
            'document_status' => $documentStatus,
            'follow_up_status' => $followUpStatus,
            'djki_application_number' => $djkiNumber,
            'verifier_name' => $verifier,
            'imported_from' => 'Google Sheets FKI register',
        ];

        $submission = ServiceSubmission::query()->where('reference', $reference)->first();
        $imported = $submission === null ? 1 : 0;
        $updated = $submission !== null ? 1 : 0;

        if ($submission === null) {
            $submission = new ServiceSubmission;
        }

        $submission->fill([
            'reference' => $reference,
            'type' => 'HKI',
            'status' => $status,
            'applicant' => $applicant,
            'email' => '',
            'phone' => '',
            'title' => $title,
            'payload' => $payload,
            'note' => $note,
        ]);
        $submission->save();

        if ($entryDate) {
            $submission->timestamps = false;
            $submission->forceFill([
                'created_at' => $entryDate,
                'updated_at' => $entryDate,
            ])->save();
            $submission->timestamps = true;
        }

        if (! $submission->history()->where('status', $status)->exists()) {
            $submission->history()->create([
                'status' => $status,
                'note' => $note ?: 'Data diimpor dari register FKI Google Sheets.',
            ]);
        }

        return [$imported, $updated];
    }

    private function parseDate(string $value): ?Carbon
    {
        $value = trim($value);
        if ($value === '' || $value === '-') {
            return null;
        }

        try {
            if (str_contains($value, '-')) {
                return Carbon::createFromFormat('Y-m-d', $value)->startOfDay();
            }

            return Carbon::createFromFormat('d/m/Y', $value)->startOfDay();
        } catch (\Throwable) {
            return null;
        }
    }
}
