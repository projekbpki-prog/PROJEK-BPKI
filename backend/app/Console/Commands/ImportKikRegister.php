<?php

namespace App\Console\Commands;

use App\Models\KikEntry;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

final class ImportKikRegister extends Command
{
    protected $signature = 'app:import-kik {file : CSV file exported from the KIK gid=0 sheet}';

    protected $description = 'Import mass KIK entries into MySQL';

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

        $header = fgetcsv($handle);
        $added = 0;
        $updated = 0;

        DB::transaction(function () use ($handle, $header, &$added, &$updated): void {
            while (($values = fgetcsv($handle)) !== false) {
                if (! is_array($header) || count($values) !== count($header)) {
                    continue;
                }

                $row = array_combine($header, $values);
                $id = trim((string) ($row['id_kik'] ?? ''));
                if (! str_starts_with($id, 'KIK-DIY-')) {
                    continue;
                }

                $entry = KikEntry::query()->where('id_kik', $id)->first();
                if ($entry === null) {
                    $entry = new KikEntry;
                    $added++;
                } else {
                    $updated++;
                }

                $entry->fill([
                    'id_kik' => $id,
                    'category' => (string) $row['kategori_kik'],
                    'sub_category' => (string) $row['sub_kategori'],
                    'name' => (string) $row['nama_kik'],
                    'other_name' => (string) ($row['nama_lain'] ?? ''),
                    'status' => (string) $row['status_pendataan'],
                    'regency' => (string) $row['kabupaten_kota'],
                    'district' => (string) $row['kapanewon_kemantren'],
                    'village' => (string) $row['kalurahan_kelurahan'],
                    'community' => (string) $row['komunitas_sentra'],
                    'latitude' => (string) ($row['latitude'] ?? ''),
                    'longitude' => (string) ($row['longitude'] ?? ''),
                    'distribution_scope' => (string) $row['cakupan_sebaran'],
                    'description' => (string) $row['deskripsi_singkat'],
                    'historical_background' => (string) ($row['latar_belakang_sejarah'] ?? ''),
                    'processing_and_features' => (string) ($row['cara_pengolahan_ciri_khas'] ?? ''),
                    'philosophical_meaning' => (string) ($row['makna_filosofis'] ?? ''),
                    'continuity_status' => (string) $row['kondisi_keberlanjutan'],
                    'related_to_gastronomy' => strtoupper((string) $row['terkait_gastronomi']) === 'YA',
                    'gastronomy_description' => (string) ($row['keterangan_gastronomi'] ?? ''),
                    'related_to_umkm' => strtoupper((string) $row['terkait_umkm']) === 'YA',
                    'umkm_description' => (string) ($row['keterangan_umkm'] ?? ''),
                    'cross_kik_relation' => (string) ($row['keterkaitan_lintas_kik'] ?? ''),
                    'defensive_protection_note' => (string) ($row['catatan_pelindungan_defensif'] ?? ''),
                    'visual_file' => (string) $row['file_visual_utama'],
                    'supporting_document' => (string) ($row['file_dokumen_pendukung'] ?? ''),
                    'data_entry_person' => (string) $row['pengisi_data'],
                    'verifier' => (string) $row['kontak_verifikator'],
                    'truth_statement' => strtoupper((string) $row['pernyataan_kebenaran']) === 'YA',
                ]);
                $entry->save();
            }
        });

        fclose($handle);
        $this->info("KIK import completed: {$added} added, {$updated} updated.");

        return self::SUCCESS;
    }
}
