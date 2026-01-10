<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;

class LoginController extends Controller
{
    /**
     * Handle an authentication attempt.
     */
    public function login(Request $request)
    {
        $credentials = $request->validate([
            "email" => ["required", "email"],
            "password" => ["required"],
        ]);

        if (Auth::attempt($credentials)) {
            $request->session()->regenerate();
            return response()->json(
                [
                    "message" => "Login successful",
                    "user" => auth()->user(),
                ],
                200,
            );
        }

        return response()->json(
            [
                "message" =>
                    "The provided credentials do not match our records.",
                "errors" => [
                    "email" => [
                        "The provided credentials do not match our records.",
                    ],
                ],
            ],
            422,
        );
    }
}
