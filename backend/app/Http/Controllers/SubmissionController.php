<?php

namespace App\Http\Controllers;

use App\Models\ServiceSubmission;
use App\Models\SubmissionDocument;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use RuntimeException;
use Throwable;

final class SubmissionController extends Controller
{
    private const APPLICATION_STATUSES = [
        'Diterima',
        'Menunggu verifikasi',
        'Dalam proses',
        'Perlu perbaikan',
        'Disetujui',
        'Ditolak',
        'Selesai',
    ];

    public function storeApplication(Request $request): JsonResponse
    {
        abort_if($request->input('type') === 'TAKON', 404);

        return $this->store($request);
    }

    public function storeQuestion(Request $request): JsonResponse
    {
        $request->merge(['type' => 'TAKON']);

        return $this->store($request);
    }

    public function store(Request $request): JsonResponse
    {
        $type = (string) $request->input('type');
        $isApplication = in_array($type, ['HKI', 'Co-Branding'], true);
        $isHki = $type === 'HKI';
        $isCobrand = $type === 'Co-Branding';
        $isTakon = $type === 'TAKON';

        $validated = $request->validate([
            'type' => ['required', Rule::in(['HKI', 'Co-Branding', 'TAKON'])],
            'applicant' => [Rule::requiredIf($isApplication), 'nullable', 'string', 'max:255'],
            'name' => [Rule::requiredIf($isTakon), 'nullable', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'region' => [Rule::requiredIf($isApplication), 'nullable', 'string', 'max:100'],
            'address' => [Rule::requiredIf($isApplication), 'nullable', 'string', 'max:2000'],
            'title' => [Rule::requiredIf($isApplication), 'nullable', 'string', 'max:255'],
            'kind' => [Rule::requiredIf($isHki), 'nullable', 'string', 'max:100'],
            'description' => [Rule::requiredIf($isHki), 'nullable', 'string', 'max:10000'],
            'organization' => [Rule::requiredIf($isCobrand), 'nullable', 'string', 'max:255'],
            'program' => [Rule::requiredIf($isCobrand), 'nullable', 'string', 'max:100'],
            'category' => [Rule::requiredIf($isCobrand), 'nullable', 'string', 'max:255'],
            'legal' => [Rule::requiredIf($isCobrand), 'nullable', 'string', 'max:5000'],
            'topic' => [Rule::requiredIf($isTakon), 'nullable', 'string', 'max:100'],
            'message' => [Rule::requiredIf($isTakon), 'nullable', 'string', 'max:10000'],
            'consent' => $isApplication ? ['required', 'accepted'] : ['sometimes', 'boolean'],
            'nik' => $isHki ? ['sometimes', 'string', 'max:16'] : ['sometimes', 'string', 'max:16'],
            'birth_place' => $isHki ? ['sometimes', 'string', 'max:255'] : ['sometimes', 'string', 'max:255'],
            'birth_date' => $isHki ? ['sometimes', 'date'] : ['sometimes', 'date'],
            'business_name' => ['sometimes', 'string', 'max:255'],
            'business_scale' => ['sometimes', 'string', 'max:255'],
            'business_sector' => ['sometimes', 'string', 'max:255'],
            'nib' => ['sometimes', 'string', 'max:100'],
            'business_legalities' => ['sometimes', 'string', 'max:5000'],
            'business_address' => ['sometimes', 'string', 'max:2000'],
            'village' => ['sometimes', 'string', 'max:255'],
            'district' => ['sometimes', 'string', 'max:255'],
            'marketing_scope' => ['sometimes', 'string', 'max:255'],
            'ip_class' => ['sometimes', 'string', 'max:255'],
            'object_colors' => ['sometimes', 'string', 'max:255'],
            'recommendation_number' => ['sometimes', 'string', 'max:255'],
            'recommendation_date' => ['sometimes', 'date'],
            'verifier_name' => ['sometimes', 'string', 'max:255'],
            'documents' => ['sometimes', 'array'],
            'documents.*' => ['file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
        ]);

        $payload = collect($validated)
            ->except(['type', 'consent', 'documents'])
            ->all();
        $referencePrefix = match ($type) {
            'HKI' => 'JIP-HKI',
            'Co-Branding' => 'JIP-CB',
            default => 'JIP-TAKON',
        };
        $reference = $referencePrefix.'-'.now()->format('Y').'-'.Str::upper(Str::random(8));
        $initialStatus = $isTakon ? 'Baru' : 'Diterima';
        $initialNote = $isTakon
            ? 'Pertanyaan diterima dan menunggu tindak lanjut.'
            : 'Pengajuan diterima dan menunggu verifikasi petugas.';
        $storedPaths = [];

        try {
            $submission = DB::transaction(function () use ($validated, $payload, $type, $reference, $initialStatus, $initialNote, &$storedPaths): ServiceSubmission {
                $submission = ServiceSubmission::query()->create([
                    'reference' => $reference,
                    'type' => $type,
                    'status' => $initialStatus,
                    'applicant' => $validated['applicant'] ?? $validated['name'],
                    'email' => $validated['email'],
                    'phone' => $validated['phone'],
                    'title' => $validated['title'] ?? $validated['topic'] ?? null,
                    'payload' => $payload,
                    'note' => $initialNote,
                ]);

                $submission->history()->create([
                    'status' => $initialStatus,
                    'note' => $initialNote,
                ]);

                foreach ($validated['documents'] ?? [] as $file) {
                    $path = $file->store('submissions/'.$reference, 'local');
                    if (! $path) {
                        throw new RuntimeException('Dokumen tidak dapat disimpan.');
                    }
                    $storedPaths[] = $path;

                    $submission->documents()->create([
                        'original_name' => $file->getClientOriginalName(),
                        'path' => $path,
                        'mime_type' => $file->getMimeType() ?: 'application/octet-stream',
                        'size' => $file->getSize(),
                    ]);
                }

                return $submission;
            });
        } catch (Throwable $exception) {
            if ($storedPaths !== []) {
                Storage::disk('local')->delete($storedPaths);
            }
            throw $exception;
        }

        return response()->json([
            'data' => [
                'reference' => $submission->reference,
                'type' => $submission->type,
                'title' => $submission->title,
                'status' => $submission->status,
                'createdAt' => $submission->created_at?->toIso8601String(),
            ],
        ], 201);
    }

    public function track(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'query' => ['required', 'string', 'max:255'],
        ]);
        $query = trim($validated['query']);
        $submissions = ServiceSubmission::query()
            ->whereIn('type', ['HKI', 'Co-Branding'])
            ->where('reference', $query)
            ->with('history')
            ->latest()
            ->limit(10)
            ->get();

        return response()->json([
            'data' => $submissions->map(fn (ServiceSubmission $submission): array => [
                'reference' => $submission->reference,
                'type' => $submission->type,
                'title' => $submission->title,
                'status' => $submission->status,
                'note' => $submission->note,
                'updatedAt' => $submission->updated_at?->toIso8601String(),
                'history' => $submission->history->map(fn ($entry): array => [
                    'status' => $entry->status,
                    'note' => $entry->note,
                    'at' => $entry->created_at?->toIso8601String(),
                ])->values(),
            ])->values(),
        ]);
    }

    public function adminIndex(Request $request): JsonResponse
    {
        $type = $request->query('type');
        $submissions = ServiceSubmission::query()
            ->whereIn('type', ['HKI', 'Co-Branding'])
            ->when($type, fn ($query) => $query->where('type', $type))
            ->with(['history', 'documents'])
            ->latest()
            ->limit(500)
            ->get();

        return response()->json([
            'data' => $submissions->map(fn (ServiceSubmission $submission): array => $this->adminRepresentation($submission))->values(),
        ]);
    }

    public function exportRegister(Request $request)
    {
        $type = $request->query('type');
        $submissions = ServiceSubmission::query()
            ->whereIn('type', ['HKI', 'Co-Branding'])
            ->when($type, fn ($query) => $query->where('type', $type))
            ->latest()
            ->get();

        $filename = 'register-permohonan-bpki-'.now()->format('Y-m-d').'.csv';
        $headers = [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="'.$filename.'"',
        ];

        return response()->streamDownload(function () use ($submissions): void {
            $output = fopen('php://output', 'w');
            if ($output === false) {
                throw new RuntimeException('Register CSV tidak dapat dibuat.');
            }

            fprintf($output, "\xEF\xBB\xBF");
            fputcsv($output, [
                'No. Registrasi',
                'Tanggal Masuk',
                'Nama Pemohon',
                'NIK Pemohon',
                'Email',
                'No. WhatsApp',
                'Nama Usaha',
                'Skala Usaha',
                'Sektor Ekraf',
                'Kabupaten / Kota',
                'Jenis KI',
                'Nama Objek / Merek KI',
                'Kelas / Kategori',
                'Alamat Usaha',
                'Kalurahan / Desa',
                'Kapanewon / Kecamatan',
                'NIB',
                'Legalitas Produk',
                'Unsur Warna',
                'Deskripsi / Filosofi',
                'Status Berkas',
                'Status Rekomendasi',
                'Petugas Verifikator',
                'No. Surat Rekomendasi',
                'Tanggal Terbit',
                'Catatan Verifikasi',
            ]);

            foreach ($submissions as $submission) {
                $payload = is_array($submission->payload) ? $submission->payload : [];
                fputcsv($output, [
                    $submission->reference,
                    $submission->created_at?->format('d/m/Y') ?? '',
                    $submission->applicant,
                    $payload['nik'] ?? '',
                    $submission->email,
                    $submission->phone,
                    $payload['organization'] ?? $payload['business_name'] ?? '',
                    $payload['business_scale'] ?? '',
                    $payload['business_sector'] ?? '',
                    $payload['region'] ?? '',
                    $payload['kind'] ?? '',
                    $submission->title ?? '',
                    $payload['ip_class'] ?? $payload['category'] ?? '',
                    $payload['business_address'] ?? $payload['address'] ?? '',
                    $payload['village'] ?? '',
                    $payload['district'] ?? '',
                    $payload['nib'] ?? '',
                    $payload['business_legalities'] ?? $payload['legal'] ?? '',
                    $payload['object_colors'] ?? '',
                    $payload['description'] ?? '',
                    $submission->status === 'Perlu perbaikan' ? 'Perlu Perbaikan' : $submission->status,
                    $submission->status,
                    $payload['verifier_name'] ?? '',
                    $payload['recommendation_number'] ?? '',
                    $payload['recommendation_date'] ?? '',
                    $submission->note ?? '',
                ]);
            }

            fclose($output);
        }, $filename, $headers);
    }

    public function adminQuestions(): JsonResponse
    {
        $questions = ServiceSubmission::query()
            ->where('type', 'TAKON')
            ->with('history')
            ->latest()
            ->limit(500)
            ->get();

        return response()->json([
            'data' => $questions->map(fn (ServiceSubmission $submission): array => [
                ...$submission->payload,
                'id' => $submission->id,
                'reference' => $submission->reference,
                'name' => $submission->applicant,
                'email' => $submission->email,
                'phone' => $submission->phone,
                'state' => $submission->status,
                'createdAt' => $submission->created_at?->toIso8601String(),
            ])->values(),
        ]);
    }

    public function updateStatus(Request $request, ServiceSubmission $submission): JsonResponse
    {
        abort_if($submission->type === 'TAKON', 404);
        $validated = $request->validate([
            'status' => ['required', Rule::in(self::APPLICATION_STATUSES)],
            'note' => ['nullable', 'string', 'max:5000', Rule::requiredIf(
                in_array($request->input('status'), ['Perlu perbaikan', 'Ditolak'], true),
            )],
        ]);

        DB::transaction(function () use ($request, $submission, $validated): void {
            $submission->update([
                'status' => $validated['status'],
                'note' => $validated['note'] ?? '',
            ]);
            $submission->history()->create([
                'changed_by' => $request->user()->id,
                'status' => $validated['status'],
                'note' => $validated['note'] ?? 'Status diperbarui oleh admin.',
            ]);
        });

        return response()->json([
            'data' => $this->adminRepresentation($submission->fresh(['history', 'documents'])),
        ]);
    }

    public function updateQuestion(Request $request, ServiceSubmission $submission): JsonResponse
    {
        abort_unless($submission->type === 'TAKON', 404);
        $validated = $request->validate([
            'status' => ['required', Rule::in(['Baru', 'Ditangani'])],
        ]);

        DB::transaction(function () use ($request, $submission, $validated): void {
            $submission->update([
                'status' => $validated['status'],
                'note' => $validated['status'] === 'Ditangani'
                    ? 'Pertanyaan telah ditangani petugas.'
                    : 'Pertanyaan menunggu tindak lanjut.',
            ]);
            $submission->history()->create([
                'changed_by' => $request->user()->id,
                'status' => $validated['status'],
                'note' => $submission->note,
            ]);
        });

        return response()->json(['data' => ['id' => $submission->id, 'state' => $submission->status]]);
    }

    public function downloadDocument(ServiceSubmission $submission, SubmissionDocument $document)
    {
        abort_unless($document->service_submission_id === $submission->id, 404);

        return Storage::disk('local')->download($document->path, $document->original_name);
    }

    private function adminRepresentation(ServiceSubmission $submission): array
    {
        return [
            ...$submission->payload,
            'id' => $submission->id,
            'reference' => $submission->reference,
            'type' => $submission->type,
            'status' => $submission->status,
            'applicant' => $submission->applicant,
            'email' => $submission->email,
            'phone' => $submission->phone,
            'title' => $submission->title,
            'note' => $submission->note,
            'createdAt' => $submission->created_at?->toIso8601String(),
            'updatedAt' => $submission->updated_at?->toIso8601String(),
            'history' => $submission->history->map(fn ($entry): array => [
                'status' => $entry->status,
                'note' => $entry->note,
                'at' => $entry->created_at?->toIso8601String(),
            ])->values(),
            'documents' => $submission->documents->map(fn (SubmissionDocument $document): array => [
                'name' => $document->original_name,
                'downloadUrl' => url('/api/admin/submissions/'.$submission->id.'/documents/'.$document->id),
            ])->values(),
        ];
    }
}
