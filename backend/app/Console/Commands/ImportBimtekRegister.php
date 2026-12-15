<?php

namespace App\Console\Commands;

use App\Models\BimtekEvaluation;
use App\Models\BimtekEvent;
use App\Models\BimtekParticipant;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

final class ImportBimtekRegister extends Command
{
    protected $signature = 'app:import-bimtek
        {events : BIMTEK events CSV gid=2}
        {participants : Participants CSV gid=1}
        {evaluations : Evaluations CSV gid=1047832448}';

    protected $description = 'Import BIMTEK events, participants and evaluations into MySQL';

    public function handle(): int
    {
        foreach (['events', 'participants', 'evaluations'] as $argument) {
            $file = (string) $this->argument($argument);
            if (! is_file($file) || ! is_readable($file)) {
                $this->error("CSV {$argument} does not exist or cannot be read.");

                return self::FAILURE;
            }
        }

        DB::transaction(function (): void {
            $this->importEvents((string) $this->argument('events'));
            $this->importParticipants((string) $this->argument('participants'));
            $this->importEvaluations((string) $this->argument('evaluations'));
        });

        $this->info('BIMTEK data import completed.');

        return self::SUCCESS;
    }

    private function importEvents(string $file): void
    {
        $handle = fopen($file, 'r');
        if ($handle === false) {
            throw new \RuntimeException('BIMTEK events CSV could not be opened.');
        }
        $header = fgetcsv($handle);
        while (($values = fgetcsv($handle)) !== false) {
            if (! is_array($header) || count($values) !== count($header)) {
                continue;
            }
            $row = array_combine($header, $values);
            $externalId = trim((string) ($row['id_jadwal_kegiatan'] ?? ''));
            if (! str_starts_with($externalId, 'BATCH-') && ! str_starts_with($externalId, 'SOS-')) {
                continue;
            }
            $date = trim((string) ($row['tanggal_pelaksanaan'] ?? ''));
            $capacity = (int) ($row['kuota_maksimal'] ?? 0);
            $event = BimtekEvent::query()->where('external_id', $externalId)->first();
            if (! $event) {
                $event = new BimtekEvent;
            }
            $event->fill([
                'external_id' => $externalId,
                'event_type' => (string) $row['jenis_kegiatan'],
                'title' => (string) $row['nama_kegiatan_topik'],
                'description' => (string) $row['nama_kegiatan_topik'],
                'starts_at' => $date.' 08:00:00',
                'ends_at' => null,
                'location' => (string) $row['model_pelaksanaan'],
                'delivery_model' => (string) $row['model_pelaksanaan'],
                'capacity' => $capacity ?: null,
                'registered_count' => (int) ($row['jumlah_terdaftar'] ?? 0),
                'remaining_quota' => (int) ($row['sisa_kuota'] ?? 0),
                'attendee_count' => (int) ($row['jumlah_hadir'] ?? 0),
                'passed_count' => (int) ($row['jumlah_lulus'] ?? 0),
                'registration_status' => (string) $row['status_pendaftaran'],
                'requirements' => null,
                'is_published' => true,
            ]);
            $event->save();
        }
        fclose($handle);
    }

    private function importParticipants(string $file): void
    {
        $handle = fopen($file, 'r');
        if ($handle === false) {
            throw new \RuntimeException('BIMTEK participants CSV could not be opened.');
        }
        $header = fgetcsv($handle);
        while (($values = fgetcsv($handle)) !== false) {
            if (! is_array($header) || count($values) !== count($header)) {
                continue;
            }
            $row = array_combine($header, $values);
            $registrationId = trim((string) ($row['id_registrasi'] ?? ''));
            if (! str_starts_with($registrationId, 'REG-KI-')) {
                continue;
            }
            $participant = BimtekParticipant::query()->where('registration_id', $registrationId)->first();
            if (! $participant) {
                $participant = new BimtekParticipant;
            }
            $participant->fill([
                'registration_id' => $registrationId,
                'event_type' => (string) $row['jenis_kegiatan'],
                'event_external_id' => (string) $row['id_jadwal_kegiatan'],
                'training_topic' => (string) $row['topik_pelatihan'],
                'certificate_name' => (string) $row['nama_lengkap_sertifikat'],
                'nik' => (string) $row['nik'],
                'gender' => (string) $row['jenis_kelamin'],
                'phone' => (string) $row['no_whatsapp'],
                'email' => (string) $row['email'],
                'region' => (string) $row['kabupaten_kota'],
                'participant_category' => (string) $row['kategori_peserta'],
                'organization' => (string) ($row['nama_usaha_instansi'] ?? ''),
                'business_sector' => (string) ($row['sektor_usaha'] ?? ''),
                'nib_status' => (string) ($row['status_nib'] ?? ''),
                'existing_ip_status' => (string) ($row['status_ki_existing'] ?? ''),
                'registration_status' => (string) $row['status_registrasi'],
                'attendance_status' => (string) $row['status_presensi'],
                'pre_test' => $this->decimalOrNull($row['skor_pre_test'] ?? ''),
                'post_test' => $this->decimalOrNull($row['skor_post_test'] ?? ''),
                'score_gain' => $this->decimalOrNull($row['peningkatan_skor'] ?? ''),
                'questionnaire_status' => (string) $row['kuesioner_evaluasi'],
                'minimum_score' => $this->decimalOrNull($row['syarat_nilai_minimal'] ?? ''),
                'pass_status' => (string) $row['status_kelulusan'],
                'certificate_number' => $this->textOrNull($row['nomor_e_sertifikat'] ?? ''),
            ]);
            $participant->save();
        }
        fclose($handle);
    }

    private function importEvaluations(string $file): void
    {
        $handle = fopen($file, 'r');
        if ($handle === false) {
            throw new \RuntimeException('BIMTEK evaluations CSV could not be opened.');
        }
        $header = fgetcsv($handle);
        while (($values = fgetcsv($handle)) !== false) {
            if (! is_array($header) || count($values) !== count($header)) {
                continue;
            }
            $row = array_combine($header, $values);
            $evaluationId = trim((string) ($row['id_evaluasi'] ?? ''));
            if (! str_starts_with($evaluationId, 'EV-KI-')) {
                continue;
            }
            $evaluation = BimtekEvaluation::query()->where('evaluation_id', $evaluationId)->first();
            if (! $evaluation) {
                $evaluation = new BimtekEvaluation;
            }
            $evaluation->fill([
                'evaluation_id' => $evaluationId,
                'participant_registration_id' => (string) $row['id_registrasi'],
                'participant_name' => (string) $row['nama_peserta'],
                'clarity_score' => (float) $row['skor_1_kejelasan_materi'],
                'relevance_score' => (float) $row['skor_2_relevansi_usaha_lokal'],
                'understanding_score' => (float) $row['skor_3_peningkatan_pemahaman_ki'],
                'case_example_score' => (float) $row['skor_4_kecukupan_contoh_kasus'],
                'speaker_score' => (float) $row['skor_5_penguasaan_narasumber'],
                'consultation_score' => (float) $row['skor_6_efektivitas_konsultasi'],
                'facility_score' => (float) $row['skor_7_kesiapan_panitia_sarana'],
                'average_score' => (float) $row['rata_rata_kepuasan'],
                'follow_up_plan' => (string) $row['rencana_tindak_lanjut'],
                'advanced_support_needed' => (string) $row['kebutuhan_pendampingan_lanjutan'],
                'feedback' => (string) ($row['masukan_dan_saran_singkat'] ?? ''),
            ]);
            $evaluation->save();
        }
        fclose($handle);
    }

    private function decimalOrNull(string $value): ?float
    {
        $value = trim($value);

        return $value === '' ? null : (float) $value;
    }

    private function textOrNull(string $value): ?string
    {
        $value = trim($value);

        return $value === '' || $value === '-' ? null : $value;
    }
}
