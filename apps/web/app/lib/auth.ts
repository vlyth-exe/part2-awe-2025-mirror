const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export interface LoginCredentials {
    email: string;
    password: string;
    [key: string]: string | undefined;
}

export interface User {
    id: number;
    email: string;
    name: string;
    role: string | null;
    role_id: number | null;
    created_at?: string | Date;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
}

export interface Module {
    id: number;
    module: string;
    active: boolean;
    students?: ModuleStudent[];
    teachers?: ModuleTeacher[];
    created_at?: string | Date;
}

export interface ModuleStudent {
    id: number;
    name: string;
    email: string;
    pivot: {
        status: string;
        enrolled_date: string | null;
        completed_date: string | null;
    };
}

export interface ModuleTeacher extends User {
    pivot: {
        created_at: string | Date;
    };
}

const getCSRFToken = async () => {
    await fetch(`${API_URL}/sanctum/csrf-cookie`, {
        method: "GET",
        credentials: "include",
    });

    const cookies = document.cookie
        .split(";")
        .reduce((acc: Record<string, string>, cookie) => {
            const [name, value] = cookie.trim().split("=");
            acc[name] = decodeURIComponent(value);
            return acc;
        }, {});

    return cookies["XSRF-TOKEN"];
};

export const login = async (data: LoginCredentials) => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "X-XSRF-TOKEN": XSRF_TOKEN,
        },
        body: JSON.stringify(data),
    });
    return response;
};

export const logout = async () => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "X-XSRF-TOKEN": XSRF_TOKEN,
        },
    });
    return response;
};

export const checkAuth = async (): Promise<AuthState> => {
    const XSRF_TOKEN = await getCSRFToken();
    try {
        const response = await fetch(`${API_URL}/user`, {
            method: "GET",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                "X-XSRF-TOKEN": XSRF_TOKEN,
            },
        });

        if (!response.ok) {
            return { user: null, isAuthenticated: false };
        }

        const user = await response.json();
        return { user, isAuthenticated: true };
    } catch {
        return { user: null, isAuthenticated: false };
    }
};

export const getModules = async (): Promise<Module[]> => {
    const response = await fetch(`${API_URL}/modules`, {
        method: "GET",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch modules");
    }

    return response.json();
};

export const createModule = async (moduleData: {
    module: string;
    active: boolean;
}): Promise<Module> => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(`${API_URL}/modules`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            "X-XSRF-TOKEN": XSRF_TOKEN,
        },
        body: JSON.stringify(moduleData),
    });

    if (!response.ok) {
        throw new Error("Failed to create module");
    }

    return response.json();
};

export const toggleModuleAvailability = async (
    moduleId: number,
): Promise<{ active: boolean }> => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(`${API_URL}/modules/${moduleId}/toggle`, {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            "X-XSRF-TOKEN": XSRF_TOKEN,
        },
    });

    if (!response.ok) {
        throw new Error("Failed to toggle module availability");
    }

    return response.json();
};

export const deleteModule = async (moduleId: number): Promise<void> => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(`${API_URL}/modules/${moduleId}`, {
        method: "DELETE",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            "X-XSRF-TOKEN": XSRF_TOKEN,
        },
    });

    if (!response.ok) {
        throw new Error("Failed to delete module");
    }
};

export const enrollInModule = async (
    moduleId: number,
): Promise<{ message: string }> => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(`${API_URL}/modules/${moduleId}/enroll`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            "X-XSRF-TOKEN": XSRF_TOKEN,
        },
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to enroll in module");
    }

    return response.json();
};

export const assignTeacher = async (
    moduleId: number,
    teacherId: number,
): Promise<{ message: string }> => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(
        `${API_URL}/modules/${moduleId}/assign-teacher`,
        {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                "X-XSRF-TOKEN": XSRF_TOKEN,
            },
            body: JSON.stringify({ teacher_id: teacherId }),
        },
    );

    if (!response.ok) {
        const error = await response.json();
        throw new Error(
            error.error || error.message || "Failed to assign teacher",
        );
    }

    return response.json();
};

export const removeTeacher = async (
    moduleId: number,
    teacherId: number,
): Promise<{ message: string }> => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(
        `${API_URL}/modules/${moduleId}/teachers/${teacherId}`,
        {
            method: "DELETE",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                "X-XSRF-TOKEN": XSRF_TOKEN,
            },
        },
    );

    if (!response.ok) {
        throw new Error("Failed to remove teacher");
    }

    return response.json();
};

export const removeStudent = async (
    moduleId: number,
    studentId: number,
): Promise<{ message: string }> => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(
        `${API_URL}/modules/${moduleId}/students/${studentId}`,
        {
            method: "DELETE",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                "X-XSRF-TOKEN": XSRF_TOKEN,
            },
        },
    );

    if (!response.ok) {
        throw new Error("Failed to remove student");
    }

    return response.json();
};

export const getModuleStudents = async (
    moduleId: number,
): Promise<ModuleStudent[]> => {
    const response = await fetch(`${API_URL}/modules/${moduleId}/students`, {
        method: "GET",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch module students");
    }

    return response.json();
};

export const gradeStudent = async (
    moduleId: number,
    studentId: number,
    status: "passed" | "failed",
): Promise<{ message: string }> => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(
        `${API_URL}/modules/${moduleId}/students/${studentId}/grade`,
        {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                "X-XSRF-TOKEN": XSRF_TOKEN,
            },
            body: JSON.stringify({ status }),
        },
    );

    if (!response.ok) {
        throw new Error("Failed to grade student");
    }

    return response.json();
};

export const deleteUser = async (userId: number): Promise<void> => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(`${API_URL}/users/${userId}`, {
        method: "DELETE",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            "X-XSRF-TOKEN": XSRF_TOKEN,
        },
    });

    if (!response.ok) {
        throw new Error("Failed to delete user");
    }
};

export const changeUserRole = async (
    userId: number,
    roleId: number,
): Promise<{ message: string }> => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(`${API_URL}/user/${userId}`, {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            "X-XSRF-TOKEN": XSRF_TOKEN,
        },
        body: JSON.stringify({ role_id: roleId }),
    });

    // Helper function to safely parse response body
    const getResponseBody = async (res: Response) => {
        const contentType = res.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
            try {
                return await res.json();
            } catch {
                return null;
            }
        }
        return null;
    };

    if (!response.ok) {
        const errorData = await getResponseBody(response);
        if (errorData && (errorData.error || errorData.message)) {
            throw new Error(errorData.error || errorData.message);
        }

        // If we couldn't parse JSON, try to get text for debugging
        const text = await response.text();
        console.error("API Error Response:", text.substring(0, 500));

        throw new Error(
            `Failed to change user role (Status: ${response.status}). The server returned an unexpected response.`,
        );
    }

    return response.json();
};

export const getAllUsers = async (): Promise<User[]> => {
    const response = await fetch(`${API_URL}/users`, {
        method: "GET",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch users");
    }

    const json = await response.json();
    return json.data;
};

export interface MagicLinkResponse {
    magic_link: string;
    email: string;
    expires_at: string;
    message: string;
}

export const generateMagicLink = async (
    email: string,
    userRoleId?: number,
): Promise<MagicLinkResponse> => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(`${API_URL}/magic-link/generate`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            "X-XSRF-TOKEN": XSRF_TOKEN,
        },
        body: JSON.stringify({
            email,
            user_role_id: userRoleId,
        }),
    });

    // Helper function to safely parse response body
    const getResponseBody = async (res: Response) => {
        const contentType = res.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
            try {
                return await res.json();
            } catch {
                return null;
            }
        }
        return null;
    };

    if (!response.ok) {
        const errorData = await getResponseBody(response);
        if (errorData && (errorData.error || errorData.message)) {
            throw new Error(errorData.error || errorData.message);
        }

        // If we couldn't parse JSON, try to get text for debugging
        const text = await response.text();
        console.error("API Error Response:", text.substring(0, 500));

        throw new Error(
            `Failed to generate magic link (Status: ${response.status}). The server returned an unexpected response. Please check that you are logged in as an admin and try again.`,
        );
    }

    const data = await getResponseBody(response);
    if (!data) {
        throw new Error("Failed to parse response from server");
    }

    return data;
};

export const validateMagicLink = async (
    token: string,
): Promise<{ valid: boolean; email?: string; error?: string }> => {
    const response = await fetch(`${API_URL}/magic-link/validate/${token}`, {
        method: "GET",
        credentials: "include",
    });

    if (!response.ok) {
        const error = await response.json();
        return { valid: false, error: error.error || "Invalid token" };
    }

    return response.json();
};

export const setPasswordFromMagicLink = async (
    token: string,
    name: string,
    password: string,
    password_confirmation: string,
): Promise<{ message: string; user: User }> => {
    const XSRF_TOKEN = await getCSRFToken();
    const response = await fetch(
        `${API_URL}/magic-link/setup-password/${token}`,
        {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                "X-XSRF-TOKEN": XSRF_TOKEN,
            },
            body: JSON.stringify({
                name,
                password,
                password_confirmation,
            }),
        },
    );

    if (!response.ok) {
        const error = await response.json();
        throw new Error(
            error.error || error.message || "Failed to set password",
        );
    }

    return response.json();
};
