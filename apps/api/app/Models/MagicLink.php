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
     * Get the full magic link URL
     */
    public function getUrl(): string
    {
        return route("magic-link.setup", ["token" => $this->token]);
    }
}
