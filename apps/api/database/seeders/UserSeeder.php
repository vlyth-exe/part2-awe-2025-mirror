<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            "name" => "Admin User",
            "email" => "admin@user.com",
            "email_verified_at" => now(),
            "password" => bcrypt("Tiaspbiqe2r!"),
            "user_role_id" => 1,
        ]);

        User::create([
            "name" => "Teacher User",
            "email" => "teacher@user.com",
            "email_verified_at" => now(),
            "password" => bcrypt("Tiaspbiqe2r!"),
            "user_role_id" => 2,
        ]);

        User::create([
            "name" => "Student User",
            "email" => "student@user.com",
            "email_verified_at" => now(),
            "password" => bcrypt("Tiaspbiqe2r!"),
            "user_role_id" => 3,
        ]);

        User::create([
            "name" => "Alumni User",
            "email" => "old-student@user.com",
            "email_verified_at" => now(),
            "password" => bcrypt("Tiaspbiqe2r!"),
            "user_role_id" => 4,
        ]);
    }
}
