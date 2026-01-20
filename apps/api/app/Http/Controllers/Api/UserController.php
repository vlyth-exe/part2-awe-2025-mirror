<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\MagicLink;
use App\Models\User;
use App\Models\UserRole;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function index()
    {
        return UserResource::collection(User::all());
    }

    public function show(User $user)
    {
        return new UserResource($user);
    }

    public function generateMagicLink(Request $request)
    {
        // Validate request - only admins can generate magic links
        $request->validate([
            "email" => "required|email",
            "user_role_id" => "nullable|exists:user_roles,id",
        ]);

        // Ensure user is admin
        if (!$request->user()->isAdmin()) {
            return response()->json(
                [
                    "error" =>
                        "Unauthorized. Only admins can generate magic links.",
                ],
                403,
            );
        }

        // Check if email already exists
        $existingUser = User::where("email", $request->email)->first();
        if ($existingUser) {
            return response()->json(
                ["error" => "A user with this email already exists."],
                400,
            );
        }

        // Generate token and create magic link
        $token = MagicLink::generateToken();
        $userRoleId =
            $request->user_role_id ??
            UserRole::where("role", "student")->value("id");

        $magicLink = MagicLink::create([
            "email" => $request->email,
            "token" => $token,
            "user_role_id" => $userRoleId,
            "expires_at" => now()->addHours(24), // Expires in 24 hours
        ]);

        return response()->json(
            [
                "magic_link" => $magicLink->getUrl(),
                "email" => $magicLink->email,
                "expires_at" => $magicLink->expires_at,
                "message" =>
                    "Magic link generated successfully. Copy it below.",
            ],
            201,
        );
    }

    public function destroy(User $user)
    {
        // Prevent users from deleting themselves
        if ($user->id === auth()->id()) {
            return response()->json(
                ["error" => "You cannot delete your own account."],
                403,
            );
        }

        // Delete the user
        $user->delete();

        return response()->json(
            ["message" => "User deleted successfully"],
            200,
        );
    }
}
