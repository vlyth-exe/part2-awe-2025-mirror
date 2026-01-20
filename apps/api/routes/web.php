<?php

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\LoginController;
use App\Http\Controllers\Api\LogoutController;
use App\Http\Controllers\Api\ModuleController;
use App\Http\Controllers\Api\MagicLinkController;

Route::post("/login", [LoginController::class, "login"]);
Route::post("/logout", [LogoutController::class, "logout"]);

// Public Magic Link Routes (for user registration)
// These must be outside auth:sanctum middleware
Route::get("/magic-link/validate/{token}", [
    MagicLinkController::class,
    "validateToken",
]);
Route::post("/magic-link/setup-password/{token}", [
    MagicLinkController::class,
    "setPassword",
]);

Route::middleware("auth:sanctum")->group(function () {
    Route::get("/user", function () {
        return response()->json([
            "id" => auth()->user()->id,
            "email" => auth()->user()->email,
            "name" => auth()->user()->name,
            "role" => auth()->user()->userRole->role ?? null,
            "role_id" => auth()->user()->user_role_id,
        ]);
    });
    // User Management
    Route::get("/users", [UserController::class, "index"]);
    Route::get("/user/enrollments", [
        ModuleController::class,
        "getUserEnrollments",
    ]);
    Route::get("/user/{user}", [UserController::class, "show"]);
    Route::put("/user/{user}", [ModuleController::class, "changeUserRole"]);
    Route::delete("/users/{user}", [UserController::class, "destroy"]);
    // Magic Link Generation (Admin Only)
    Route::post("/magic-link/generate", [
        UserController::class,
        "generateMagicLink",
    ]);
    // Module Management
    Route::get("/modules", [ModuleController::class, "index"]);
    Route::post("/modules", [ModuleController::class, "store"]);
    Route::delete("/modules/{module}", [ModuleController::class, "destroy"]);
    Route::put("/modules/{module}/toggle", [
        ModuleController::class,
        "toggleAvailability",
    ]);
    Route::post("/modules/{module}/enroll", [
        ModuleController::class,
        "enroll",
    ]);
    Route::get("/modules/{module}/students", [
        ModuleController::class,
        "getModuleStudents",
    ]);
    Route::post("/modules/{module}/students/{studentId}/grade", [
        ModuleController::class,
        "gradeStudent",
    ]);
    Route::post("/modules/{module}/assign-teacher", [
        ModuleController::class,
        "assignTeacher",
    ]);
    Route::delete("/modules/{module}/teachers/{teacherId}", [
        ModuleController::class,
        "removeTeacher",
    ]);
    Route::delete("/modules/{module}/students/{studentId}", [
        ModuleController::class,
        "removeStudent",
    ]);
});
