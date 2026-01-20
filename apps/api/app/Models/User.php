<?php

namespace App\Models;

use App\Models\Module;
// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, HasApiTokens;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = ["name", "email", "password", "user_role_id"];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = ["password", "remember_token"];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            "email_verified_at" => "datetime",
            "password" => "hashed",
        ];
    }
    /**
     * Get the user role for the user.
     */
    public function userRole()
    {
        return $this->belongsTo(UserRole::class);
    }

    public function isAdmin()
    {
        return $this->userRole && $this->userRole->role === "admin";
    }

    public function isTeacher()
    {
        return $this->userRole && $this->userRole->role === "teacher";
    }

    public function isStudent()
    {
        return $this->userRole && $this->userRole->role === "student";
    }

    public function isOldStudent()
    {
        return $this->userRole && $this->userRole->role === "old_student";
    }

    public function enrolledModules(): BelongsToMany
    {
        return $this->belongsToMany(Module::class, "module_user_pivot")
            ->wherePivot("role", "student")
            ->wherePivot("status", "enrolled")
            ->withPivot("status", "enrolled_date")
            ->withTimestamps();
    }

    public function teachingModules(): BelongsToMany
    {
        return $this->belongsToMany(Module::class, "module_user_pivot")
            ->wherePivot("role", "teacher")
            ->withTimestamps();
    }

    public function completedModules(): BelongsToMany
    {
        return $this->belongsToMany(Module::class, "module_user_pivot")
            ->wherePivot("role", "student")
            ->wherePivot("status", ["passed", "failed"])
            ->withPivot("status", "completed_date")
            ->withTimestamps();
    }

    public function allModules(): BelongsToMany
    {
        return $this->belongsToMany(Module::class, "module_user_pivot")
            ->wherePivot("role", "student")
            ->withPivot("status", "enrolled_date", "completed_date")
            ->withTimestamps();
    }

    public function canEnrollInMoreModules(): bool
    {
        return $this->enrolledModules()->count() < 4;
    }
}
