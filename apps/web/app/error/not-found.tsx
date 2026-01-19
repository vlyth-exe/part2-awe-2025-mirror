import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-background via-background to-accent/5 p-4">
            <Card className="w-full max-w-md text-center shadow-lg border-border/50">
                <CardHeader className="space-y-2">
                    <div className="mx-auto mb-4 relative">
                        <div className="text-8xl font-bold text-primary/20">
                            404
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <svg
                                className="w-16 h-16 text-primary animate-pulse"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                    </div>
                    <CardTitle className="text-2xl font-bold text-foreground">
                        Error Page Not Found
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                        The error page you&apos;re looking for doesn&apos;t
                        exist.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                        Navigate back to safety using one of these options:
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2 justify-center">
                        <Button
                            asChild
                            variant="default"
                            className="w-full sm:w-auto"
                        >
                            <Link href="/">Go Home</Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="w-full sm:w-auto"
                        >
                            <Link href="/dashboard">Go to Dashboard</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
