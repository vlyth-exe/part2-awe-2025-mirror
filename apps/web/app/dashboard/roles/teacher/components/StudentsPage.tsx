"use client";

export default function StudentsPage() {
    return (
        <div className="m-3">
            <div className="mb-4">
                <h1 className="text-2xl font-bold">Students</h1>
                <p className="text-muted-foreground">
                    View students enrolled in your modules and manage their grades
                </p>
            </div>

            {/* Students list placeholder */}
            <div className="rounded-lg border p-8 text-center">
                <div className="flex flex-col items-center gap-2">
                    <div className="rounded-full bg-muted p-3">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-muted-foreground"
                        >
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                    </div>
                    <h3 className="font-semibold">No students found</h3>
                    <p className="text-sm text-muted-foreground max-w-sm">
                        Students enrolled in your modules will appear here. You can view their
                        status and assign PASS/FAIL grades.
                    </p>
                </div>
            </div>
        </div>
    );
}
