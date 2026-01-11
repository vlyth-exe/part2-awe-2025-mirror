<?php

namespace App\Policies;

use App\Models\Module;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;
use Illuminate\Auth\Access\Response;

class ModulePolicy
{
    use HandlesAuthorization;

    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return true;
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->isAdmin();
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Module $module): bool
    {
        return $user->isAdmin();
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, Module $module): bool
    {
        return $user->isAdmin();
    }

    public function enroll(User $user, Module $module): bool
    {
        if (!$user->isStudent()) {
            return false;
        }
        if ($module->students()->where("user_id", $user->id)->exists()) {
            return false;
        }
        if (!$user->canEnrollInMoreModules()) {
            return false;
        }
        if ($module->isFull()) {
            return false;
        }
        if (!$module->active) {
            return false;
        }

        return true;
    }

    /**
     * Determine whether the user can view students of the module.
     */
    public function viewStudents(User $user, Module $module): bool
    {
        return $module->teachers()->where("user_id", $user->id)->exists();
    }

    /**
     * Determine whether the user can grade students of the module.
     */
    public function grade(User $user, Module $module): bool
    {
        return $module->teachers()->where("user_id", $user->id)->exists();
    }

    /**
     * Determine whether the user can assign a teacher to the module.
     */
    public function assignTeacher(User $user, Module $module): bool
    {
        return $user->isAdmin();
    }

    public function removeStudent(User $user, Module $module): bool
    {
        return $user->isAdmin();
    }
}
