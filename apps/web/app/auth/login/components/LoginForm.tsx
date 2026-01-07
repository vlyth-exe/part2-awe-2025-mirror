"use client";

import { useState, FormEvent } from "react";
import { login, type LoginCredentials } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { AlertCircleIcon, Loader2Icon } from "lucide-react";

export default function LoginForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(event.currentTarget);
        const credentials = Object.fromEntries(formData) as LoginCredentials;

        try {
            const response = await login(credentials);

            if (response.ok) {
                // Success! Redirect to a protected page
                alert("Logged in successfully!");
                window.location.href = "/dashboard";
            } else if (response.status === 422) {
                // Laravel validation error
                const data = await response.json();
                setError(data.message || "Invalid credentials.");
            } else {
                setError("An unexpected error occurred.");
            }
        } catch (err) {
            setError(
                "Unable to connect to our services. Please try again later.",
            );
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card>
                <CardHeader>
                    <CardTitle>Login to SynapseVLE</CardTitle>
                    <CardDescription>
                        Enter your email below to login to your account
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit}>
                        {error && (
                            <Alert className="mb-3.5" variant="destructive">
                                <AlertCircleIcon />
                                <AlertDescription> {error} </AlertDescription>
                            </Alert>
                        )}
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="user@example.com"
                                    required
                                />
                            </Field>
                            <Field>
                                <div className="flex items-center">
                                    <FieldLabel htmlFor="password">
                                        Password
                                    </FieldLabel>
                                </div>
                                <Input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                />
                            </Field>
                            <Field>
                                <Button
                                    type="submit"
                                    variant="outline"
                                    disabled={loading}
                                    className="hover:cursor-pointer"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2Icon className="animate-spin" />
                                            Logging in...
                                        </>
                                    ) : (
                                        "Login"
                                    )}
                                </Button>
                            </Field>
                        </FieldGroup>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
