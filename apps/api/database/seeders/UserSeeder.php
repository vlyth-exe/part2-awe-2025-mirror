<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            "name" => "Another User",
            "email" => "a@user.com",
            "email_verified_at" => now(),
            "password" => bcrypt("Tiaspbiqe2r!"),
            "user_role_id" => 1,
        ]);
    }
}
