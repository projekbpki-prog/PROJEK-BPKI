<?php

namespace App\Http\Controllers;

use App\Models\BimtekEvaluation;
use App\Models\BimtekEvent;
use App\Models\BimtekParticipant;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

final class BimtekEventController extends Controller
{
    public function publicIndex(): JsonResponse
    {
        return response()->json([
            'data' => BimtekEvent::query()
                ->where('is_published', true)
                ->where('starts_at', '>=', now())
                ->orderBy('starts_at')
                ->get(),
        ]);
    }

    public function adminIndex(): JsonResponse
    {
        return response()->json([
            'data' => BimtekEvent::query()->orderByDesc('starts_at')->limit(200)->get(),
        ]);
    }

    public function adminParticipants(): JsonResponse
    {
        return response()->json([
            'data' => BimtekParticipant::query()->latest()->limit(500)->get(),
        ]);
    }

    public function adminEvaluations(): JsonResponse
    {
        return response()->json([
            'data' => BimtekEvaluation::query()->latest()->limit(500)->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $event = BimtekEvent::query()->create($this->validated($request));

        return response()->json(['data' => $event], 201);
    }

    public function update(Request $request, BimtekEvent $event): JsonResponse
    {
        $event->update($this->validated($request));

        return response()->json(['data' => $event->refresh()]);
    }

    public function destroy(BimtekEvent $event): JsonResponse
    {
        $event->delete();

        return response()->json(['message' => 'Jadwal BIMTEK berhasil dihapus.']);
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string', 'max:5000'],
            'starts_at' => ['required', 'date'],
            'ends_at' => ['nullable', 'date', 'after_or_equal:starts_at'],
            'location' => ['required', 'string', 'max:255'],
            'capacity' => ['nullable', 'integer', 'min:1', 'max:100000'],
            'requirements' => ['nullable', 'string', 'max:5000'],
            'is_published' => ['required', 'boolean'],
        ]);
    }
}
