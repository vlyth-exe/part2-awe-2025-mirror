"use client";

export default function ModulesPage() {
    return (
        <div className="m-3">
            <div className="mb-4">
                <h1 className="text-2xl font-bold">My Modules</h1>
                <p className="text-muted-foreground">
                    View and manage modules assigned to you
                </p>
            </div>

            {/* Modules list placeholder */}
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
                            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                        </svg>
                    </div>
                    <h3 className="font-semibold">No modules found</h3>
                    <p className="text-sm text-muted-foreground max-w-sm">
                        Modules assigned to you by administrators will appear here.
                    </p>
                </div>
            </div>
        </div>
    );
}
