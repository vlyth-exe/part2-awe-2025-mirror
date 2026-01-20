<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Carbon\Carbon;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\User>
 */
class UserFactory extends Factory
{
    /**
     * The current password being used by the factory.
     */
    protected static ?string $password;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            "name" => fake()->name(),
            "email" => fake()->unique()->safeEmail(),
            "email_verified_at" => now(),
            "created_at" => fake()->dateTimeBetween("-12 months", "now"),
            "password" => (static::$password ??= Hash::make("Tiaspbiqe2r!")),
            "user_role_id" => \App\Models\UserRole::where(
                "role",
                "student",
            )->value("id"),
        ];
    }

    /**
     * Indicate that the model's email address should be unverified.
     */
    public function unverified(): static
    {
        return $this->state(
            fn(array $attributes) => [
                "email_verified_at" => null,
            ],
        );
    }

    /**
     * Indicate that the user is an admin.
     */
    public function admin(): static
    {
        return $this->state(
            fn(array $attributes) => [
                "user_role_id" => \App\Models\UserRole::where(
                    "role",
                    "admin",
                )->value("id"),
            ],
        );
    }

    /**
     * Indicate that the user is a teacher.
     */
    public function teacher(): static
    {
        return $this->state(
            fn(array $attributes) => [
                "user_role_id" => \App\Models\UserRole::where(
                    "role",
                    "teacher",
                )->value("id"),
            ],
        );
    }

    /**
     * Indicate that the user is a student.
     */
    public function student(): static
    {
        return $this->state(
            fn(array $attributes) => [
                "user_role_id" => \App\Models\UserRole::where(
                    "role",
                    "student",
                )->value("id"),
            ],
        );
    }

    /**
     * Indicate that the user is an old student (alumni).
     */
    public function oldStudent(): static
    {
        return $this->state(
            fn(array $attributes) => [
                "user_role_id" => \App\Models\UserRole::where(
                    "role",
                    "old_student",
                )->value("id"),
            ],
        );
    }
}
