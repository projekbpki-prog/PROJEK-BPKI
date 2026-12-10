<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

final class RolesAndLocalAdminSeeder extends Seeder
{
    /**
     * Create the agreed role names and ONE local development admin account.
     *
     * This is scaffold/demo data for local development only — it is not an
     * official JOGJA IP account and must never be shipped to production.
     */
    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        $roles = ['admin', 'staff', 'applicant'];

        foreach ($roles as $role) {
            Role::findOrCreate($role, 'web');
        }

        $password = env('LOCAL_ADMIN_PASSWORD', 'admin');

        $admin = User::updateOrCreate(
            ['username' => 'admin'],
            [
                'name' => 'Local Admin (dev)',
                'email' => env('LOCAL_ADMIN_EMAIL', 'admin@jogja-ip.local'),
                'password' => Hash::make($password),
                'email_verified_at' => now(),
            ],
        );

        $admin->syncRoles(['admin']);

        $this->command?->warn(sprintf(
            'LOCAL DEV ONLY: seeded admin "%s" using the local admin password. Do not deploy this account.',
            $admin->username,
        ));
    }
}
