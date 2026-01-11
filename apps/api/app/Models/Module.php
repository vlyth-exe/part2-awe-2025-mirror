<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Module extends Model
{
    protected $fillable = ["module", "active"];

    protected $casts = [
        "active" => "boolean",
    ];

    public function students(): BelongsToMany
    {
        return $this->belongsToMany(User::class, "module_user_pivot")
            ->wherePivot("role", "student")
            ->withPivot("status", "enrollment_date", "completion_date")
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
