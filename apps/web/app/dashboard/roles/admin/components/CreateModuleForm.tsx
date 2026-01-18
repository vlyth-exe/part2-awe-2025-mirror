"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    createModuleSchema,
    type CreateModuleFormData,
} from "../../../lib/validation/createModule";

import { useCreateModule } from "../hooks/useCreateModule";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
    Loader2,
    CheckCircle,
    AlertCircle,
    Layers,
    Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CreateModuleFormProps {
    onSuccess: () => void;
    onCancel: () => void;
}

export default function CreateModuleForm({
    className,
    onSuccess,
    onCancel,
    ...props
}: React.ComponentProps<"div"> & CreateModuleFormProps) {
    const { error, isSubmitting, success, submit, resetState } =
        useCreateModule();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<CreateModuleFormData>({
        resolver: zodResolver(createModuleSchema),
        defaultValues: {
            module: "",
            active: true,
        },
    });

    const handleFormSubmit = async (data: CreateModuleFormData) => {
        await submit(data);
        if (!error) {
            reset();
            onSuccess();
        }
    };

    return (
        <div className={cn("flex flex-col gap-4", className)} {...props}>
            {/* Success Alert */}
            {success && (
                <Alert className="border-green-500/50 bg-green-500/10 animate-in fade-in-50 slide-in-from-top-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                        Module created successfully!
                    </AlertDescription>
                </Alert>
            )}

            {/* Error Alert */}
            {error && (
                <Alert className="border-red-500/50 bg-red-500/10 animate-in fade-in-50 slide-in-from-top-2">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                    <AlertDescription className="text-red-800">
                        {error}
                    </AlertDescription>
                </Alert>
            )}

            <form
                onSubmit={handleSubmit(handleFormSubmit)}
                noValidate
                className="space-y-4"
            >
                <div className="space-y-3">
                    {/* Module Name Field */}
                    <div className="space-y-1.5">
                        <Label
                            htmlFor="module"
                            className="text-sm font-medium text-foreground"
                        >
                            <div className="flex items-center gap-2">
                                <Layers className="h-4 w-4 text-muted-foreground" />
                                Module Name
                            </div>
                        </Label>
                        <Input
                            {...register("module", { required: true })}
                            id="module"
                            type="text"
                            placeholder="e.g., Advanced Web Development"
                            disabled={isSubmitting}
                            aria-invalid={errors.module ? "true" : "false"}
                            aria-describedby={
                                errors.module ? "module-error" : undefined
                            }
                            className={cn(
                                "h-11 text-base transition-all duration-200 focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder:text-muted-foreground/60",
                                errors.module
                                    ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                                    : "border-input",
                            )}
                        />
                        {errors.module && (
                            <p
                                id="module-error"
                                className="text-sm text-red-500 flex items-center gap-1 animate-in fade-in-50 slide-in-from-left-1 mt-1"
                                role="alert"
                            >
                                <AlertCircle className="h-3.5 w-3.5" />
                                {errors.module.message}
                            </p>
                        )}
                    </div>

                    {/* Module Status */}
                    <div className="flex items-center gap-3 p-3 rounded-lg border bg-muted/30">
                        <input
                            {...register("active")}
                            id="active"
                            type="checkbox"
                            disabled={isSubmitting}
                            className="h-4 w-4 accent-primary cursor-pointer"
                        />
                        <Label
                            htmlFor="active"
                            className="text-sm font-medium cursor-pointer flex-1"
                        >
                            Make module active
                        </Label>
                        <span className="text-xs text-muted-foreground">
                            Enable enrollment
                        </span>
                    </div>
                </div>

                {/* Action Buttons */}
                    <div className="flex gap-3">
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 h-11 text-base font-medium shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-md"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="mr-2 h-4 w-4" />
                                    Create Module
                                </>
                            )}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => {
                                reset();
                                resetState();
                                onCancel();
                            }}
                            disabled={isSubmitting}
                            className="h-11 px-6 text-base font-medium transition-all duration-200 hover:bg-muted hover:translate-y-px active:translate-y-0"
                        >
                            Cancel
                        </Button>
                    </div>
            </form>
        </div>
    );
}
