<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Module;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;

class ModuleController extends Controller
{
    public function index()
    {
        $user = Auth::user()->load("userRole");

        if (!$user->userRole) {
            return response()->json(["message" => "No Role Assigned"], 403);
        }

        switch ($user->userRole->role) {
            case "student":
                $modules = Module::where("active", true)
                    ->with("students")
                    ->get();
                break;
            case "teacher":
                $modules = Module::with(["students", "teachers"])
                    ->whereHas("teachers", function ($query) use ($user) {
                        $query->where("user_id", $user->id);
                    })
                    ->get();
                break;
            case "admin":
                $modules = Module::with(["students", "teachers"])->get();
                break;
            default:
                $modules = [];
        }
        return response()->json($modules);
    }

    public function store(Request $request)
    {
        Gate::authorize("create", Module::class);

        $validated = $request->validate([
            "module" => "required|string|max:255",
            "active" => "boolean",
        ]);

        $module = Module::create($validated);

        return response()->json($module, 201);
    }

    public function destroy(Module $module)
    {
        Gate::authorize("delete", $module);

        // Detach all students and teachers before deleting
        $module->students()->detach();
        $module->teachers()->detach();

        $module->delete();

        return response()->json([
            "message" => "Module deleted successfully",
        ]);
    }

    public function toggleAvailability(Module $module)
    {
        Gate::authorize("update", $module);

        $module->active = !$module->active;
        $module->save();

        return response()->json([
            "message" => "Module availability toggled successfully",
            "active" => $module->active,
        ]);
    }

    public function enroll(Module $module)
    {
        if (!Auth::user()->can("enroll", $module)) {
            return response()->json(
                [
                    "message" =>
                        "You are not authorized to enroll in this module",
                ],
                403,
            );
        }

        $user = Auth::user();

        $module->students()->attach($user->id, [
            "role" => "student",
            "status" => "enrolled",
            "enrolled_date" => now(),
        ]);

        return response()->json([
            "message" => "You have successfully enrolled in the module",
        ]);
    }

    public function getModuleStudents(Module $module)
    {
        Gate::authorize("viewStudents", $module);

        $students = $module
            ->students()
            ->withPivot("status", "enrolled_date", "completed_date")
            ->get();

        return response()->json($students);
    }

    public function gradeStudent(Request $request, Module $module, $studentId)
    {
        Gate::authorize("grade", $module);

        $validated = $request->validate([
            "status" => "required|in:passed,failed",
        ]);

        $module->students()->updateExistingPivot($studentId, [
            "status" => $validated["status"],
            "completed_date" => now(),
        ]);

        return response()->json([
            "message" => "Student graded successfully",
        ]);
    }

    public function assignTeacher(Request $request, Module $module)
    {
        Gate::authorize("assignTeacher", $module);

        $validated = $request->validate([
            "teacher_id" => "required|exists:users,id",
        ]);

        $teacher = User::find($validated["teacher_id"]);

        if (!$teacher->isTeacher()) {
            return response()->json(
                [
                    "error" => "The selected user is not a teacher",
                ],
                400,
            );
        }

        if ($module->teachers()->where("user_id", $teacher->id)->exists()) {
            return response()->json(
                [
                    "error" => "The teacher is already assigned to the module",
                ],
                400,
            );
        }

        $module->teachers()->attach($teacher->id, ["role" => "teacher"]);

        return response()->json([
            "message" => "Teacher assigned successfully",
        ]);
    }

    public function removeTeacher(Module $module, $teacherId)
    {
        Gate::authorize("assignTeacher", $module);

        $module->teachers()->detach($teacherId);

        return response()->json([
            "message" => "Teacher removed successfully",
        ]);
    }

    public function removeStudent(Module $module, $studentId)
    {
        Gate::authorize("removeStudent", $module);

        $module->students()->detach($studentId);

        return response()->json([
            "message" => "Student removed successfully",
        ]);
    }

    public function changeUserRole(Request $request, $userId)
    {
        $currentUser = Auth::user();

        // Find the target user by ID explicitly to avoid route model binding issues
        $user = User::findOrFail($userId);

        try {
            // Call policy directly instead of using Gate to avoid route parameter confusion
            $policy = new \App\Policies\UserPolicy();
            if (!$policy->updateRole($currentUser, $user)) {
                throw new \Illuminate\Auth\Access\AuthorizationException(
                    "You are not authorized to change this user's role.",
                );
            }

            $validated = $request->validate([
                "role_id" => "required|exists:user_roles,id",
            ]);

            $user->user_role_id = $validated["role_id"];

            if (!$user->save()) {
                return response()->json(
                    ["error" => "Failed to update user role"],
                    500,
                );
            }

            return response()->json([
                "message" => "User role changed successfully",
            ]);
        } catch (\Illuminate\Auth\Access\AuthorizationException $e) {
            return response()->json(
                [
                    "error" =>
                        "You are not authorized to change this user's role. Only admins can change roles, and you cannot change your own role.",
                ],
                403,
            );
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(["error" => $e->getMessage()], 422);
        } catch (\Exception $e) {
            return response()->json(
                ["error" => "An error occurred while changing user role."],
                500,
            );
        }
    }

    public function getUserEnrollments()
    {
        $user = Auth::user();

        $enrollments = $user
            ->allModules()
            ->get()
            ->map(function ($module) {
                return [
                    "module_id" => $module->id,
                    "module_name" => $module->module,
                    "module_active" => $module->active,
                    "enrolled_date" => $module->pivot->enrolled_date,
                    "completed_date" => $module->pivot->completed_date,
                    "status" => $module->pivot->status,
                ];
            });

        return response()->json($enrollments);
    }
}
