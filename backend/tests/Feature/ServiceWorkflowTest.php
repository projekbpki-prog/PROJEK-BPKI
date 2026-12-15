<?php

namespace Tests\Feature;

use App\Models\KikEntry;
use App\Models\ServiceSubmission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class ServiceWorkflowTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_hki_submission_is_saved_and_can_be_tracked_without_exposing_contact_details(): void
    {
        Storage::fake('local');
        $response = $this->postJson('/api/submissions', [
            'type' => 'HKI',
            'applicant' => 'Pemohon Contoh',
            'email' => 'pemohon@example.test',
            'phone' => '08123456789',
            'region' => 'Kota Yogyakarta',
            'kind' => 'Hak Cipta',
            'address' => 'Alamat contoh',
            'title' => 'Karya Contoh',
            'description' => 'Deskripsi karya contoh',
            'consent' => 'on',
            'documents' => [
                UploadedFile::fake()->create('bukti.pdf', 12, 'application/pdf'),
                UploadedFile::fake()->create('surat.pdf', 12, 'application/pdf'),
            ],
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.type', 'HKI')
            ->assertJsonPath('data.status', 'Diterima')
            ->assertJsonMissingPath('data.email')
            ->assertJsonMissingPath('data.applicant')
            ->assertJsonMissingPath('data.documents');

        $submission = ServiceSubmission::query()->with('documents')->firstOrFail();
        $this->assertDatabaseHas('service_submissions', [
            'reference' => $submission->reference,
            'applicant' => 'Pemohon Contoh',
        ]);
        $this->assertCount(2, $submission->documents);
        Storage::disk('local')->assertExists($submission->documents[0]->path);
        Storage::disk('local')->assertExists($submission->documents[1]->path);

        $this->getJson('/api/submissions/track?query='.$submission->reference)
            ->assertOk()
            ->assertJsonPath('data.0.reference', $submission->reference)
            ->assertJsonMissingPath('data.0.email');

        $document = $submission->documents[0];
        $downloadUrl = '/api/admin/submissions/'.$submission->id.'/documents/'.$document->id;
        $this->getJson($downloadUrl)->assertUnauthorized();
        $this->actingAs($this->admin(), 'sanctum')
            ->get($downloadUrl)
            ->assertOk()
            ->assertHeader('content-disposition');
    }

    public function test_public_cobranding_submission_is_saved_with_its_program_data(): void
    {
        $this->postJson('/api/submissions', [
            'type' => 'Co-Branding',
            'applicant' => 'Pemohon Contoh',
            'organization' => 'Usaha Contoh',
            'email' => 'pemohon@example.test',
            'phone' => '08123456789',
            'region' => 'Kabupaten Sleman',
            'program' => 'Jogja Mark',
            'address' => 'Alamat usaha',
            'title' => 'Produk Contoh',
            'category' => 'Kerajinan',
            'legal' => 'NIB terdaftar',
            'consent' => 'on',
        ])->assertCreated()
            ->assertJsonPath('data.type', 'Co-Branding');

        $this->assertDatabaseHas('service_submissions', [
            'type' => 'Co-Branding',
            'title' => 'Produk Contoh',
        ]);
    }

    public function test_hki_register_details_are_saved_and_admin_can_export_them_as_csv(): void
    {
        $this->postJson('/api/submissions', [
            'type' => 'HKI',
            'applicant' => 'Harry Kurniawan',
            'email' => 'harry@example.test',
            'phone' => '081228997711',
            'region' => 'Kota Yogyakarta',
            'kind' => 'Merek',
            'address' => 'Gedongtengen',
            'title' => 'BAKPIA JOGJA RETNO KENCANA',
            'description' => 'Simbol budaya Yogyakarta',
            'nik' => '3404071508890002',
            'organization' => 'Kurnia Bakpia',
            'business_scale' => 'Usaha Mikro',
            'business_sector' => 'Kuliner',
            'nib' => '1284000392817',
            'business_address' => 'Jl. HOS Cokroaminoto',
            'village' => 'Tegalrejo',
            'district' => 'Tegalrejo',
            'ip_class' => 'Kelas 30',
            'object_colors' => 'Emas, Cokelat',
            'consent' => 'on',
        ])->assertCreated();

        $submission = ServiceSubmission::query()->firstOrFail();
        $this->assertSame('3404071508890002', $submission->payload['nik']);
        $this->assertSame('1284000392817', $submission->payload['nib']);

        $response = $this->actingAs($this->admin(), 'sanctum')
            ->get('/api/admin/submissions/export');

        $response->assertOk();
        $response->assertHeader('content-type', 'text/csv; charset=UTF-8');
        $this->assertStringContainsString('No. Registrasi', $response->streamedContent());
        $this->assertStringContainsString('Harry Kurniawan', $response->streamedContent());
        $this->assertStringContainsString('3404071508890002', $response->streamedContent());
    }

    public function test_spreadsheet_register_can_be_imported_by_reference(): void
    {
        $file = tempnam(sys_get_temp_dir(), 'bpki-register-');
        $this->assertNotFalse($file);
        file_put_contents($file, implode("\n", [
            '"","","","","","","","","","","","","","","","","","",""',
            '"","No. Registrasi","","Nama Pemohon","NIK Pemohon","No. WhatsApp","Nama Usaha / Komunitas","Sektor Ekraf","Kabupaten / Kota","Jenis KI","Nama Objek / Merek KI","Kelas / Kategori","Status Berkas","Petugas Verifikator","Status Rekomendasi","No. Surat Rekomendasi","Tgl Terbit","Catatan Verifikasi / Tindak Lanjut"',
            '"1","REG/BPKI-DIY/2026/001","12/12/2026","Harry Kurniawan, S.Sn.","3404071508890002","0812-2899-7711","Kurnia Bakpia","Kuliner","Kota Yogyakarta","Merek","BAKPIA JOGJA","Kelas 30","Lengkap","Dr. Danang","Rekomendasi Terbit","500.12.1/REK-KI/BPKI/XII/2026/042","12/12/2026","Disetujui"',
        ]));

        $this->assertSame(0, Artisan::call('app:import-register', ['file' => $file]));

        $this->assertDatabaseHas('service_submissions', [
            'reference' => 'REG/BPKI-DIY/2026/001',
            'applicant' => 'Harry Kurniawan, S.Sn.',
            'phone' => '0812-2899-7711',
            'title' => 'BAKPIA JOGJA',
            'status' => 'Disetujui',
        ]);

        $submission = ServiceSubmission::query()
            ->where('reference', 'REG/BPKI-DIY/2026/001')
            ->firstOrFail();
        $this->assertSame('3404071508890002', $submission->payload['nik']);

        $this->assertSame(0, Artisan::call('app:import-register', ['file' => $file]));
        $this->assertSame(1, ServiceSubmission::query()->count());

        unlink($file);
    }

    public function test_fki_register_can_be_imported_and_updated_by_reference(): void
    {
        $file = tempnam(sys_get_temp_dir(), 'fki-register-');
        $this->assertNotFalse($file);
        file_put_contents($file, implode("\n", [
            '"","REGISTER PEMANTAUAN FASILITASI"',
            '"","No. Registrasi","","Nama Pemohon","Nama Usaha / Lembaga","Kabupaten / Kota","Sektor Ekraf","Jenis KI","Nama Objek / Merek KI","Kelas / Kategori","Status Berkas","Status Tindak Lanjut","No. Permohonan DJKI","Petugas Verifikator","Keterangan / Catatan"',
            '"1","FKI-DIY-2026-001","2026-11-10","Raden Mas Danang Wicaksono","CV Kraton Heritage Craft","Kota Yogyakarta","Kriya & Desain","Merek","KRATON BATIK LEATHER","Kelas 18, 25","Lengkap","Didaftarkan DJKI","DID2026084129","Budi Santoso, S.ST.Par.","Objek lolos uji substantif BPKI"',
        ]));

        $this->assertSame(0, Artisan::call('app:import-register', ['file' => $file]));
        $this->assertDatabaseHas('service_submissions', [
            'reference' => 'FKI-DIY-2026-001',
            'applicant' => 'Raden Mas Danang Wicaksono',
            'title' => 'KRATON BATIK LEATHER',
            'status' => 'Disetujui',
        ]);

        $submission = ServiceSubmission::query()
            ->where('reference', 'FKI-DIY-2026-001')
            ->firstOrFail();
        $this->assertSame('DID2026084129', $submission->payload['djki_application_number']);

        $this->assertSame(0, Artisan::call('app:import-register', ['file' => $file]));
        $this->assertSame(1, ServiceSubmission::query()->where('reference', 'FKI-DIY-2026-001')->count());

        unlink($file);
    }

    public function test_public_takon_message_is_saved_and_admin_can_update_its_follow_up_state(): void
    {
        $response = $this->postJson('/api/questions', [
            'type' => 'TAKON',
            'name' => 'Penanya Contoh',
            'email' => 'penanya@example.test',
            'phone' => '08123456789',
            'topic' => 'BIMTEK',
            'message' => 'Mohon informasi jadwal.',
        ]);
        $response->assertCreated()->assertJsonPath('data.status', 'Baru');

        $submission = ServiceSubmission::query()->firstOrFail();
        $this->getJson('/api/admin/questions')->assertUnauthorized();

        $this->actingAs($this->admin(), 'sanctum')
            ->getJson('/api/admin/questions')
            ->assertOk()
            ->assertJsonPath('data.0.name', 'Penanya Contoh');

        $this->patchJson('/api/admin/questions/'.$submission->id, ['status' => 'Ditangani'])
            ->assertOk()
            ->assertJsonPath('data.state', 'Ditangani');

        $this->assertDatabaseHas('service_submissions', [
            'id' => $submission->id,
            'status' => 'Ditangani',
        ]);
    }

    public function test_only_admins_can_manage_submissions_and_rejection_requires_a_note(): void
    {
        $submission = ServiceSubmission::query()->create([
            'reference' => 'JIP-HKI-2026-TEST0001',
            'type' => 'HKI',
            'status' => 'Diterima',
            'applicant' => 'Pemohon',
            'email' => 'pemohon@example.test',
            'phone' => '08123456789',
            'title' => 'Karya',
            'payload' => [],
            'note' => 'Menunggu verifikasi.',
        ]);

        $this->actingAs(User::factory()->create(), 'sanctum')
            ->getJson('/api/admin/submissions')
            ->assertForbidden();

        $this->actingAs($this->admin(), 'sanctum');
        $this->patchJson('/api/admin/submissions/'.$submission->id, [
            'status' => 'Ditolak',
        ])->assertUnprocessable()->assertJsonValidationErrors('note');

        $this->patchJson('/api/admin/submissions/'.$submission->id, [
            'status' => 'Ditolak',
            'note' => 'Dokumen belum lengkap.',
        ])->assertOk()->assertJsonPath('data.status', 'Ditolak');
    }

    public function test_kik_entries_are_separate_from_application_submissions(): void
    {
        $entry = KikEntry::query()->create([
            'id_kik' => 'KIK-DIY-TEST-0001',
            'category' => 'Indikasi Asal',
            'sub_category' => 'Kuliner',
            'name' => 'Geplak Test',
            'status' => 'Terverifikasi',
            'regency' => 'Bantul',
            'district' => 'Bantul',
            'village' => 'Ringinharjo',
            'community' => 'Sentra Test',
            'distribution_scope' => 'Kabupaten/Kota',
            'description' => 'Deskripsi KIK test',
            'continuity_status' => 'Aktif dilestarikan',
            'visual_file' => 'test.jpg',
            'data_entry_person' => 'Enumerator',
            'verifier' => 'Verifikator',
        ]);

        $this->assertDatabaseMissing('service_submissions', ['title' => 'Geplak Test']);
        $this->assertDatabaseHas('kik_entries', ['id_kik' => $entry->id_kik]);

        $this->getJson('/api/kik')
            ->assertOk()
            ->assertJsonPath('data.0.id_kik', 'KIK-DIY-TEST-0001');

        $this->getJson('/api/admin/kik')->assertUnauthorized();
        $this->actingAs($this->admin(), 'sanctum')
            ->patchJson('/api/admin/kik/'.$entry->id, ['status' => 'Dipublikasikan'])
            ->assertOk()
            ->assertJsonPath('data.status', 'Dipublikasikan');
    }

    public function test_bimtek_events_are_public_only_after_an_admin_publishes_them(): void
    {
        $this->getJson('/api/bimtek-events')->assertOk()->assertJsonCount(0, 'data');

        $this->actingAs($this->admin(), 'sanctum')
            ->postJson('/api/admin/bimtek-events', [
                'title' => 'BIMTEK Merek',
                'description' => 'Pengenalan proses pendaftaran merek.',
                'starts_at' => now()->addWeek()->toIso8601String(),
                'ends_at' => now()->addWeek()->addHours(2)->toIso8601String(),
                'location' => 'Yogyakarta',
                'capacity' => 30,
                'requirements' => 'Membawa identitas.',
                'is_published' => true,
            ])
            ->assertCreated()
            ->assertJsonPath('data.title', 'BIMTEK Merek');

        $this->getJson('/api/bimtek-events')
            ->assertOk()
            ->assertJsonPath('data.0.title', 'BIMTEK Merek');
    }

    private function admin(): User
    {
        $role = Role::query()->firstOrCreate([
            'name' => 'admin',
            'guard_name' => 'web',
        ]);
        $user = User::factory()->create();
        $user->assignRole($role);

        return $user;
    }
}
