<?php

namespace App\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Module extends Model
{
    use HasFactory;
    protected $fillable = ["module", "active"];

    protected $casts = [
        "active" => "boolean",
    ];

    public function students(): BelongsToMany
    {
        return $this->belongsToMany(User::class, "module_user_pivot")
            ->wherePivot("role", "student")
            ->withPivot("status", "enrolled_date", "completed_date")
            ->withTimestamps();
    }
    public function teachers(): BelongsToMany
    {
        return $this->belongsToMany(User::class, "module_user_pivot")
            ->wherePivot("role", "teacher")
            ->withTimestamps();
    }
    public function isFull(): bool
    {
        return $this->students()->count() >= 10;
    }
    public function isAvailable(): bool
    {
        return $this->active && !$this->isFull();
    }
}
