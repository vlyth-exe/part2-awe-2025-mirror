<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class MagicLink extends Model
{
    use HasFactory;

    protected $fillable = [
        "email",
        "token",
        "user_role_id",
        "expires_at",
        "used_at",
    ];

    protected $casts = [
        "expires_at" => "datetime",
        "used_at" => "datetime",
    ];

    /**
     * Generate a new magic link token
     */
    public static function generateToken(): string
    {
        return Str::random(64);
    }

    /**
     * Check if the magic link is valid
     */
    public function isValid(): bool
    {
        return $this->used_at === null && $this->expires_at->isFuture();
    }

    /**
     * Mark the magic link as used
     */
    public function markAsUsed(): void
    {
        $this->update(["used_at" => now()]);
    }

    /**
     * Get the full magic link URL for user registration
     *
     * This constructs a complete URL that points to the web application's
     * registration page where users can set their password and complete
     * their account setup.
     *
     * The URL format is: {WEB_APP_URL}/auth/register/{token}
     *
     * @return string The complete magic link URL
     * @throws \Exception If the token is not set
     */
    public function getUrl(): string
    {
        // Get the web app URL from environment
        $webAppUrl = env("FRONTEND_URL");

        // Ensure the URL doesn't end with a slash and the path starts with one
        $baseUrl = rtrim($webAppUrl, "/");
        $registrationPath = "/auth/register/" . $this->token;

        return $baseUrl . $registrationPath;
    }
}
