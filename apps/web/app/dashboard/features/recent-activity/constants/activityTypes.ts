'use client';

import type { ActivityType } from '../types/activity';

/**
 * Labels for activity types used in filter UI
 */
export const ACTIVITY_TYPE_LABELS: Record<ActivityType, string> = {
    UserCreated: "New Users",
    ModuleCreated: "New Modules",
    StudentEnrolled: "Enrollments",
    StudentCompleted: "Completions",
    TeacherAssigned: "Teacher Assignments",
};

/**
 * Number of items to show per page on mobile
 */
export const MOBILE_PAGE_SIZE = 10;
