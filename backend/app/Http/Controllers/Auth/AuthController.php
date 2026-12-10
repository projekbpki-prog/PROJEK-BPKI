<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Resources\AuthenticatedUserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

final class AuthController extends Controller
{
    private const MAX_ATTEMPTS = 5;

    private const DECAY_SECONDS = 60;

    /**
     * Authenticate a staff/applicant against the Sanctum session guard.
     */
    public function login(LoginRequest $request): JsonResponse
    {
        $identifier = (string) $request->string('usernameOrEmail')->trim();
        $throttleKey = $this->throttleKey($identifier, $request);

        if (RateLimiter::tooManyAttempts($throttleKey, self::MAX_ATTEMPTS)) {
            $seconds = RateLimiter::availableIn($throttleKey);

            throw ValidationException::withMessages([
                'usernameOrEmail' => "Terlalu banyak percobaan masuk. Coba lagi dalam {$seconds} detik.",
            ])->status(429);
        }

        $user = User::findByLogin($identifier);

        if (! $user || ! Hash::check((string) $request->input('password'), $user->password)) {
            RateLimiter::hit($throttleKey, self::DECAY_SECONDS);

            throw ValidationException::withMessages([
                'usernameOrEmail' => 'Username atau kata sandi salah.',
            ]);
        }

        RateLimiter::clear($throttleKey);

        // Regenerate the session id to prevent session fixation on login.
        $request->session()->regenerate();
        auth()->login($user);

        return $this->sessionResponse($request, $user);
    }

    /**
     * Return the authenticated identity for the current session.
     */
    public function user(Request $request): JsonResponse
    {
        return $this->sessionResponse($request, $request->user());
    }

    /**
     * Invalidate the session and rotate the CSRF token.
     */
    public function logout(Request $request): JsonResponse
    {
        auth()->guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['message' => 'Anda telah keluar.']);
    }

    private function sessionResponse(Request $request, User $user): JsonResponse
    {
        return (new AuthenticatedUserResource($user))
            ->response()
            ->setStatusCode(200)
            ->header('Cache-Control', 'no-store');
    }

    private function throttleKey(string $identifier, Request $request): string
    {
        return Str::lower($identifier).'|'.$request->ip();
    }
}
