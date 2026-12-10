<?php

namespace Tests\Feature;

use App\Models\ServiceSubmission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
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
