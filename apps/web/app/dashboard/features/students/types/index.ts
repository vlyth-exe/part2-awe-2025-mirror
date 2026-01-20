import type { Module } from "@/lib/auth";

// ============================================================================
// STUDENT DATA TYPES
// ============================================================================

/**
 * Extended student type with module information
 */
export interface StudentWithModules {
    id: number;
    name: string;
    email: string;
    modules: {
        id: number;
        module_name: string;
        status: string;
        enrolled_date: string | null;
        completed_date: string | null;
        is_graded: boolean;
        grade?: "passed" | "failed";
    }[];
}

/**
 * Student enrollment status
 */
export type StudentStatus =
    | "enrolled"
    | "in_progress"
    | "completed"
    | "passed"
    | "failed";

/**
 * Student filter options
 */
export interface StudentFilters {
    /** Search query for student name or email */
    searchQuery: string;
    /** Filter by enrollment status */
    selectedStatuses: StudentStatus[];
    /** Filter by specific module(s) - can be multiple */
    selectedModuleIds: number[];
}

// ============================================================================
// COMPONENT PROPS
// ============================================================================

/**
 * Props for StudentsPage component
 */
export interface StudentsPageProps {
    /** The ID of the teacher viewing the students */
    teacherId: number;
}

/**
 * Props for StudentList component
 */
export interface StudentListProps {
    /** Array of students to display */
    students: StudentWithModules[];
    /** Whether currently loading */
    loading: boolean;
    /** Error message if any */
    error: string | null;
    /** Current filter settings */
    filters: StudentFilters;
    /** Callback when search query changes */
    onSearchChange: (query: string) => void;
    /** Callback when status filter changes */
    onStatusToggle: (status: StudentStatus) => void;
    /** Callback when module filter changes */
    onModuleToggle: (moduleId: number) => void;
    /** Callback to clear all filters */
    onClearFilters: () => void;
    /** Available modules for filtering */
    availableModules: Module[];
    /** Callback when student is graded */
    onGradeStudent: (
        studentId: number,
        moduleId: number,
        grade: "passed" | "failed",
    ) => Promise<void>;
    /** Whether a grade operation is in progress */
    isGrading: boolean;
}

/**
 * Props for StudentCard component
 * @deprecated Card view has been removed in favor of table view only
 */
export interface StudentCardProps {
    /** Student data to display */
    student: StudentWithModules[];
    /** Callback when student is graded */
    onGradeStudent: (
        studentId: number,
        moduleId: number,
        grade: "passed" | "failed",
    ) => Promise<void>;
    /** Whether grading is disabled */
    isGrading: boolean;
}

/**
 * Props for StudentFilters component
 */
export interface StudentFiltersProps {
    /** Current search query */
    searchQuery: string;
    /** Currently selected statuses */
    selectedStatuses: StudentStatus[];
    /** Currently selected modules */
    selectedModuleIds: number[];
    /** Available modules */
    availableModules: Module[];
    /** Whether any filters are active */
    hasActiveFilters: boolean;
    /** Callback when search changes */
    onSearchChange: (query: string) => void;
    /** Callback when status is toggled */
    onStatusToggle: (status: StudentStatus) => void;
    /** Callback when module is toggled */
    onModuleToggle: (moduleId: number) => void;
    /** Callback to clear filters */
    onClearFilters: () => void;
}

/**
 * Props for StudentRow component (table view)
 */
export interface StudentRowProps {
    /** Array of students to display */
    students: StudentWithModules[];
    /** Whether the row can be edited */
    canGrade: boolean;
    /** Callback when grade is applied */
    onGrade: (
        studentId: number,
        moduleId: number,
        grade: "passed" | "failed",
    ) => Promise<void>;
    /** Whether grading is in progress */
    isGrading: boolean;
}

/**
 * Props for GradeStudentDialog component
 */
export interface GradeStudentDialogProps {
    /** Whether the dialog is open */
    open: boolean;
    /** Callback when dialog open state changes */
    onOpenChange: (open: boolean) => void;
    /** Student to grade */
    student: StudentWithModules[];
    /** Module being graded */
    moduleId: number;
    /** Callback when grade is submitted */
    onGrade: (grade: "passed" | "failed") => Promise<void>;
    /** Whether submitting */
    isSubmitting: boolean;
}

// ============================================================================
// HOOK RETURNS
// ============================================================================

/**
 * Return type for useStudents hook
 */
export interface UseStudentsReturn {
    /** Array of students with their modules */
    students: StudentWithModules[];
    /** Loading state */
    loading: boolean;
    /** Error message if any */
    error: string | null;
    /** Function to refetch students */
    refetch: () => Promise<void>;
    /** Function to grade a student */
    gradeStudent: (
        studentId: number,
        moduleId: number,
        grade: "passed" | "failed",
    ) => Promise<void>;
    /** Whether a grade operation is in progress */
    isGrading: boolean;
}

/**
 * Return type for useStudentFilters hook
 */
export interface UseStudentFiltersReturn {
    /** Current filter state */
    filters: StudentFilters;
    /** Function to update search query */
    setSearchQuery: (query: string) => void;
    /** Function to toggle status filter */
    toggleStatus: (status: StudentStatus) => void;
    /** Function to toggle module filter */
    toggleModule: (moduleId: number) => void;
    /** Function to clear all filters */
    clearFilters: () => void;
    /** Students after applying filters */
    filteredStudents: StudentWithModules[];
    /** Whether any filters are active */
    hasActiveFilters: boolean;
    /** Number of active filters */
    activeFilterCount: number;
}

/**
 * Return type for useStudentGrading hook
 */
export interface UseStudentGradingReturn {
    /** Function to grade a student */
    gradeStudent: (
        studentId: number,
        moduleId: number,
        grade: "passed" | "failed",
    ) => Promise<void>;
    /** Whether a grading operation is in progress */
    isGrading: boolean;
    /** Error from last grading attempt */
    gradingError: string | null;
    /** Student ID being graded */
    gradingStudentId: number | null;
    /** Module ID being graded */
    gradingModuleId: number | null;
}

// ============================================================================
// CONSTANTS
// ============================================================================

/**
 * Available student status options for filtering
 */
export const STUDENT_STATUS_OPTIONS: {
    value: StudentStatus;
    label: string;
    color: string;
}[] = [
    { value: "enrolled", label: "Enrolled", color: "bg-blue-500" },
    { value: "in_progress", label: "In Progress", color: "bg-yellow-500" },
    { value: "completed", label: "Completed", color: "bg-purple-500" },
    { value: "passed", label: "Passed", color: "bg-green-500" },
    { value: "failed", label: "Failed", color: "bg-red-500" },
];

/**
 * Grade options
 */
export const GRADE_OPTIONS: {
    value: "passed" | "failed";
    label: string;
    color: string;
    icon: string;
}[] = [
    { value: "passed", label: "Pass", color: "text-green-600", icon: "✓" },
    { value: "failed", label: "Fail", color: "text-red-600", icon: "✕" },
];
