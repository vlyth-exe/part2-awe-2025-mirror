"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { logout } from "@/lib/auth";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Loader2Icon } from "lucide-react";

export default function LogoutPage() {
    const router = useRouter();

    useEffect(() => {
        logout().catch(() => {});

        const timer = setTimeout(() => {
            router.push("/auth/login");
        }, 2000);

        return () => clearTimeout(timer);
    }, [router]);

    return (
        <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
            <Alert>
                <Loader2Icon className="animate-spin" />
                <AlertTitle>Logging Out...</AlertTitle>
                <AlertDescription>
                    You will be redirected to the login page shortly.
                </AlertDescription>
            </Alert>
        </div>
    );
}
