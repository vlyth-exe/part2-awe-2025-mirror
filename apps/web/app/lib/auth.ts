export interface LoginCredentials {
    email: string;
    password: string;
    [key: string]: string | undefined;
}

export const login = async (data: LoginCredentials) => {
    const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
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

    const xsrfToken = cookies["XSRF-TOKEN"];

    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "X-XSRF-TOKEN": xsrfToken,
        },
        body: JSON.stringify(data),
    });
    return response;
};
