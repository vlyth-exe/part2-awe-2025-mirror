<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create specific known users for consistent testing
        // These users are always available with the same credentials
        User::firstOrCreate(
            ["email" => "admin@user.com"],
            [
                "name" => "Admin User",
                "email" => "admin@user.com",
                "email_verified_at" => now(),
                "password" => bcrypt("Tiaspbiqe2r!"),
                "user_role_id" => 1,
            ],
        );

        User::firstOrCreate(
            ["email" => "teacher@user.com"],
            [
                "name" => "Teacher User",
                "email" => "teacher@user.com",
                "email_verified_at" => now(),
                "password" => bcrypt("Tiaspbiqe2r!"),
                "user_role_id" => 2,
            ],
        );

        User::firstOrCreate(
            ["email" => "student@user.com"],
            [
                "name" => "Student User",
                "email" => "student@user.com",
                "email_verified_at" => now(),
                "password" => bcrypt("Tiaspbiqe2r!"),
                "user_role_id" => 3,
            ],
        );

        User::firstOrCreate(
            ["email" => "old-student@user.com"],
            [
                "name" => "Alumni User",
                "email" => "old-student@user.com",
                "email_verified_at" => now(),
                "password" => bcrypt("Tiaspbiqe2r!"),
                "user_role_id" => 4,
            ],
        );

        // Create additional random test users using factories
        // This allows for bulk testing with realistic data

        // Additional Teachers (2 more)
        User::factory()->teacher()->count(2)->create();

        // Additional Students (14 more)
        User::factory()->student()->count(14)->create();
    }
}
