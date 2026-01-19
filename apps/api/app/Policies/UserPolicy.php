<?php

namespace App\Policies;

use App\Models\User;
use Illuminate\Auth\Access\Response;
use Illuminate\Auth\Access\HandlesAuthorization;

class UserPolicy
{
    use HandlesAuthorization;

    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $this->isAdmin($user);
    }
    /**
     * Determine whether the user can manage the model.
     */
    public function manage(User $user): bool
    {
        return $this->isAdmin($user);
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, User $targetUser): bool
    {
        return $user->id === $targetUser->id || $user->isAdmin();
    }

    public function updateRole(User $user, User $targetUser): bool
    {
        if (!$user->isAdmin()) {
            return false;
        }

        if ($user->id === $targetUser->id) {
            return false;
        }

        return true;
    }
}
