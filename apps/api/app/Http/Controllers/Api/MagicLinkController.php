<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MagicLink;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class MagicLinkController extends Controller
{
    /**
     * Validate magic link token
     */
    public function validateToken($token)
    {
        $magicLink = MagicLink::where("token", $token)->first();

        if (!$magicLink) {
            return response()->json(
                ["valid" => false, "error" => "Invalid token"],
                404,
            );
        }

        if (!$magicLink->isValid()) {
            if ($magicLink->used_at) {
                return response()->json(
                    [
                        "valid" => false,
                        "error" => "This link has already been used",
                    ],
                    400,
                );
            }
            if ($magicLink->expires_at->isPast()) {
                return response()->json(
                    ["valid" => false, "error" => "This link has expired"],
                    400,
                );
            }
        }

        return response()->json([
            "valid" => true,
            "email" => $magicLink->email,
        ]);
    }

    /**
     * Set password and create user account
     */
    public function setPassword(Request $request, $token)
    {
        $request->validate([
            "name" => "required|string|max:255",
            "password" => "required|min:6|confirmed",
        ]);

        $magicLink = MagicLink::where("token", $token)->first();

        if (!$magicLink) {
            return response()->json(["error" => "Invalid token"], 404);
        }

        if (!$magicLink->isValid()) {
            if ($magicLink->used_at) {
                return response()->json(
                    ["error" => "This link has already been used"],
                    400,
                );
            }
            return response()->json(["error" => "This link has expired"], 400);
        }

        // Create user
        $user = User::create([
            "name" => $request->name,
            "email" => $magicLink->email,
            "password" => Hash::make($request->password),
            "user_role_id" => $magicLink->user_role_id,
            "email_verified_at" => now(),
        ]);

        // Mark magic link as used
        $magicLink->markAsUsed();

        return response()->json(
            [
                "message" => "Account created successfully",
                "user" => [
                    "id" => $user->id,
                    "name" => $user->name,
                    "email" => $user->email,
                    "role" => $user->userRole->role,
                ],
            ],
            201,
        );
    }
}
