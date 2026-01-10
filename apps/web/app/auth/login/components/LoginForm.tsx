"use client";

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
import { useLoginForm } from "../hooks/useLoginForm";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormData } from "../lib/Validation";
import { useForm } from "react-hook-form";
import { useMemo } from "react";

export default function LoginForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    const { error: apiError, onSubmit } = useLoginForm();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const allErrors = useMemo(() => {
        const errorMessages: string[] = [];

        if (errors.email?.message) errorMessages.push(errors.email.message);
        if (errors.password?.message)
            errorMessages.push(errors.password.message);
        if (apiError) errorMessages.push(apiError);

        return errorMessages;
    }, [errors, apiError]);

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
                    <form onSubmit={handleSubmit(onSubmit)} noValidate>
                        {allErrors.length > 0 && (
                            <Alert className="mb-3.5" variant="destructive">
                                <AlertCircleIcon />
                                <AlertDescription>
                                    {allErrors.length > 1 ? (
                                        <ul className="list-disc list-inside space-y-1">
                                            {allErrors.map((error, index) => (
                                                <li key={index}>{error}</li>
                                            ))}
                                        </ul>
                                    ) : (
                                        allErrors[0]
                                    )}
                                </AlertDescription>
                            </Alert>
                        )}
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                <Input
                                    {...register("email", { required: true })}
                                    id="email"
                                    type="email"
                                    placeholder="user@example.com"
                                    aria-invalid={
                                        errors.email ? "true" : "false"
                                    }
                                    aria-describedby={
                                        errors.email ? "email-error" : undefined
                                    }
                                    className={
                                        errors.email ? "border-red-500" : ""
                                    }
                                />
                            </Field>
                            <Field>
                                <div className="flex items-center">
                                    <FieldLabel htmlFor="password">
                                        Password
                                    </FieldLabel>
                                </div>
                                <Input
                                    {...register("password", {
                                        required: true,
                                    })}
                                    id="password"
                                    type="password"
                                    aria-invalid={
                                        errors.password ? "true" : "false"
                                    }
                                    aria-describedby={
                                        errors.password
                                            ? "password-error"
                                            : undefined
                                    }
                                    className={
                                        errors.password
                                            ? "border-red-500 pr-10"
                                            : "pr-10"
                                    }
                                />
                            </Field>
                            <Field>
                                <Button
                                    type="submit"
                                    variant="outline"
                                    disabled={isSubmitting}
                                    className="hover:cursor-pointer"
                                    aria-busy={isSubmitting}
                                >
                                    {isSubmitting ? (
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
