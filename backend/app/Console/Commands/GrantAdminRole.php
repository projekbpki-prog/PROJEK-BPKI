<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Spatie\Permission\Models\Role;

final class GrantAdminRole extends Command
{
    protected $signature = 'app:grant-admin {email : Email of an existing account}';

    protected $description = 'Grant the admin role to an existing account';

    public function handle(): int
    {
        $user = User::query()->where('email', $this->argument('email'))->first();
        if (! $user) {
            $this->error('No account was found with that email. Create the account before granting access.');

            return self::FAILURE;
        }

        if ($user->hasRole('admin')) {
            $this->info('That account already has the admin role.');

            return self::SUCCESS;
        }

        if (! $this->confirm("Grant the admin role to {$user->email}?")) {
            $this->comment('No changes were made.');

            return self::SUCCESS;
        }

        $user->assignRole(Role::findOrCreate('admin', 'web'));
        $this->info('The admin role has been assigned.');

        return self::SUCCESS;
    }
}
