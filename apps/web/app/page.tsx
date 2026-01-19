"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    BookOpen,
    Users,
    GraduationCap,
    Shield,
    TrendingUp,
    ArrowRight,
    Sparkles,
    Lock,
    CheckCircle,
} from "lucide-react";

function ScrollReveal({
    children,
    delay = 0,
}: {
    children: React.ReactNode;
    delay?: number;
}) {
    const [isVisible, setIsVisible] = useState(false);
    const [ref, setRef] = useState<HTMLElement | null>(null);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(
        typeof window !== "undefined"
            ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
            : false,
    );

    useEffect(() => {
        const mediaQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );

        const handleChange = (e: MediaQueryListEvent) => {
            setPrefersReducedMotion(e.matches);
        };

        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, []);

    useEffect(() => {
        if (!ref) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 },
        );

        observer.observe(ref);

        return () => observer.disconnect();
    }, [ref]);

    if (prefersReducedMotion) {
        return <div ref={setRef}>{children}</div>;
    }

    return (
        <div
            ref={setRef}
            className={`transition-all duration-1000 ease-out ${
                isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
            }`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}

function FloatingBackground() {
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(
        typeof window !== "undefined"
            ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
            : false,
    );

    useEffect(() => {
        const mediaQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );

        const handleChange = (e: MediaQueryListEvent) => {
            setPrefersReducedMotion(e.matches);
        };

        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, []);

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
            <div
                className={`absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl ${prefersReducedMotion ? "" : "animate-float"}`}
            />
            <div
                className={`absolute top-1/3 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl ${prefersReducedMotion ? "" : "animate-float-delayed"}`}
            />
            <div
                className={`absolute bottom-1/4 left-1/3 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl ${prefersReducedMotion ? "" : "animate-float-slow"}`}
            />
            <div
                className={`absolute top-1/2 right-1/3 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl ${prefersReducedMotion ? "" : "animate-float-delayed-slow"}`}
            />
        </div>
    );
}

export default function Home() {
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(
        typeof window !== "undefined"
            ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
            : false,
    );
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );

        const handleChange = (e: MediaQueryListEvent) => {
            setPrefersReducedMotion(e.matches);
        };

        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, []);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(
                window.innerWidth < 768 ||
                    window.innerWidth < window.innerHeight * 1.3,
            );
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    return (
        <div className="min-h-screen bg-background">
            <FloatingBackground />

            {/* Navigation */}
            <nav className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50 transition-all duration-300 shadow-sm">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 group cursor-pointer">
                        <div
                            className={`w-10 h-10 bg-linear-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center transition-transform duration-300 shadow-lg ${!prefersReducedMotion && !isMobile ? "group-hover:scale-110 group-hover:shadow-primary/50" : ""}`}
                        >
                            <Sparkles className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <span
                            className={`text-2xl font-bold bg-linear-to-r from-primary to-purple-600 bg-clip-text text-transparent transition-all duration-300 ${!prefersReducedMotion && !isMobile ? "group-hover:from-purple-600 group-hover:to-pink-600" : ""}`}
                        >
                            Synapse VLE
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="/auth/login">
                            <Button
                                variant="ghost"
                                className={`transition-transform duration-300 ${!prefersReducedMotion && !isMobile ? "hover:scale-105" : ""}`}
                            >
                                Sign In
                            </Button>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative overflow-hidden py-20 md:py-32">
                <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-background to-purple-500/5" />

                {/* Animated blobs behind the gradient */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div
                        className={`absolute top-1/4 left-1/5 w-80 h-80 bg-primary/20 rounded-full blur-3xl ${prefersReducedMotion || isMobile ? "" : "animate-blob"}`}
                        style={{ animationDuration: "15s" }}
                    />
                    <div
                        className={`absolute top-1/3 right-1/6 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl ${prefersReducedMotion || isMobile ? "" : "animate-blob animation-delay-2000"}`}
                        style={{ animationDuration: "18s" }}
                    />
                    <div
                        className={`absolute bottom-1/4 left-1/3 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl ${prefersReducedMotion || isMobile ? "" : "animate-blob animation-delay-4000"}`}
                        style={{ animationDuration: "12s" }}
                    />
                    <div
                        className={`absolute top-1/2 right-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl ${prefersReducedMotion || isMobile ? "" : "animate-blob animation-delay-6000"}`}
                        style={{ animationDuration: "20s" }}
                    />
                </div>

                <div className="container mx-auto px-4 relative">
                    <div className="max-w-4xl mx-auto text-center">
                        <ScrollReveal>
                            <span
                                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 ${prefersReducedMotion || isMobile ? "" : "animate-pulse"}`}
                            >
                                <Lock className="w-4 h-4 text-primary" />
                                <span className="text-sm font-medium text-primary">
                                    Secure Internal Platform
                                </span>
                            </span>
                        </ScrollReveal>

                        <ScrollReveal delay={100}>
                            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                                Welcome to
                                <span
                                    className={`bg-linear-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent block ${prefersReducedMotion || isMobile ? "" : "animate-linear-x"}`}
                                >
                                    Synapse VLE
                                </span>
                            </h1>
                        </ScrollReveal>

                        <ScrollReveal delay={200}>
                            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                                Your institution&apos;s secure virtual learning
                                environment for courses, collaboration, and
                                academic success.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={300}>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <div className="relative inline-block group">
                                    {!prefersReducedMotion && !isMobile && (
                                        <>
                                            {/* Glow effect behind button */}
                                            <div className="absolute inset-0 bg-linear-to-r from-primary/40 to-purple-600/40 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -z-10 scale-110 dark:opacity-50 dark:group-hover:opacity-80" />
                                            {/* Dust particles around the button */}
                                            <div
                                                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                                style={{ margin: "-20px" }}
                                            >
                                                {[...Array(24)].map((_, i) => {
                                                    // Pre-calculated positions for 24 particles in a circle
                                                    const positions = [
                                                        { x: 97, y: 50 }, // 0°
                                                        { x: 94, y: 61 }, // 15°
                                                        { x: 89, y: 72.5 }, // 30°
                                                        { x: 82, y: 82 }, // 45°
                                                        { x: 72.5, y: 89 }, // 60°
                                                        { x: 61, y: 94 }, // 75°
                                                        { x: 50, y: 97 }, // 90°
                                                        { x: 39, y: 94 }, // 105°
                                                        { x: 27.5, y: 89 }, // 120°
                                                        { x: 18, y: 82 }, // 135°
                                                        { x: 11, y: 72.5 }, // 150°
                                                        { x: 6, y: 61 }, // 165°
                                                        { x: 3, y: 50 }, // 180°
                                                        { x: 6, y: 39 }, // 195°
                                                        { x: 11, y: 27.5 }, // 210°
                                                        { x: 18, y: 18 }, // 225°
                                                        { x: 27.5, y: 11 }, // 240°
                                                        { x: 39, y: 6 }, // 255°
                                                        { x: 50, y: 3 }, // 270°
                                                        { x: 61, y: 6 }, // 285°
                                                        { x: 72.5, y: 11 }, // 300°
                                                        { x: 82, y: 18 }, // 315°
                                                        { x: 89, y: 27.5 }, // 330°
                                                        { x: 94, y: 39 }, // 345°
                                                    ];
                                                    const animations = [
                                                        "floatRadial90",
                                                        "floatRadial45",
                                                        "floatRadial135",
                                                        "floatRadial180",
                                                        "floatRadial135",
                                                        "floatRadial225",
                                                        "floatRadial270",
                                                        "floatRadial225",
                                                        "floatRadial315",
                                                        "floatRadial",
                                                        "floatRadial315",
                                                        "floatRadial45",
                                                        "floatRadial270",
                                                        "floatRadial315",
                                                        "floatRadial225",
                                                        "floatRadial180",
                                                        "floatRadial225",
                                                        "floatRadial135",
                                                        "floatRadial",
                                                        "floatRadial45",
                                                        "floatRadial135",
                                                        "floatRadial180",
                                                        "floatRadial45",
                                                        "floatRadial90",
                                                    ];
                                                    const { x, y } =
                                                        positions[i];

                                                    return (
                                                        <div
                                                            key={i}
                                                            className="absolute w-1 h-1 bg-purple-500/30 dark:bg-white/20 rounded-full"
                                                            style={{
                                                                left: `${x}%`,
                                                                top: `${y}%`,
                                                                animation: `${animations[i]} ${3 + (i % 6) / 2}s ease-out ${(i % 8) / 5}s infinite`,
                                                            }}
                                                        />
                                                    );
                                                })}
                                            </div>
                                        </>
                                    )}
                                    <Link href="/auth/login">
                                        <Button
                                            size="lg"
                                            className={`text-lg px-8 bg-linear-to-r from-primary to-purple-600 h-14 relative overflow-hidden transition-all duration-300 ${!prefersReducedMotion && !isMobile ? "hover:scale-105" : ""} dark:text-white`}
                                        >
                                            {!prefersReducedMotion &&
                                                !isMobile && (
                                                    <>
                                                        <span className="absolute inset-0 bg-linear-to-r from-pink-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                        <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 dark:via-white/10" />
                                                    </>
                                                )}
                                            <span className="relative flex items-center z-10">
                                                Begin Learning
                                                {!prefersReducedMotion &&
                                                    !isMobile && (
                                                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 group-hover:scale-125 transition-all duration-300" />
                                                    )}
                                            </span>
                                        </Button>
                                    </Link>
                                </div>
                            </div>

                            <div className="mt-8 text-sm text-muted-foreground max-w-2xl mx-auto">
                                Access is provided by your institution&apos;s
                                administrator via a secure magic link sent to
                                your email.
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 md:py-32 bg-linear-to-b from-background to-muted/20">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold mb-4">
                                How to Access
                            </h2>
                            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                                Synapse VLE uses secure magic links for
                                authentication.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {[
                            {
                                icon: Users,
                                step: "1",
                                title: "Contact Admin",
                                description:
                                    "Reach out to your institution's administrator to request access to the platform.",
                            },
                            {
                                icon: Shield,
                                step: "2",
                                title: "Receive Magic Link",
                                description:
                                    "Get a secure magic link sent to your email address for one-time authentication.",
                            },
                            {
                                icon: ArrowRight,
                                step: "3",
                                title: "Sign In & Learn",
                                description:
                                    "Click the link to securely access your dashboard and begin using the platform.",
                            },
                        ].map((item, index) => (
                            <ScrollReveal key={index} delay={index * 100}>
                                <InteractiveCard>
                                    <CardHeader>
                                        <div
                                            className={`w-16 h-16 rounded-full bg-linear-to-br from-primary to-purple-600 flex items-center justify-center mx-auto mb-4 ${!prefersReducedMotion && !isMobile ? "hover:scale-110" : ""} transition-transform duration-300 shadow-lg`}
                                        >
                                            <span className="text-2xl font-bold text-white">
                                                {item.step}
                                            </span>
                                        </div>
                                        <CardTitle className="text-xl">
                                            {item.title}
                                        </CardTitle>
                                        <CardDescription className="text-base">
                                            {item.description}
                                        </CardDescription>
                                    </CardHeader>
                                </InteractiveCard>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Platform Overview Section */}
            <section className="py-20 md:py-32">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold mb-4">
                                Platform Overview
                            </h2>
                            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                                A comprehensive module management system with
                                enrollment tracking, grading, and role-based
                                access for administrators, teachers, students,
                                and old students.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {[
                            {
                                icon: BookOpen,
                                title: "Module Management",
                                description:
                                    "Administrators can create and toggle modules as available or unavailable for enrollment.",
                            },
                            {
                                icon: Users,
                                title: "User Management",
                                description:
                                    "Administrators can create teacher accounts and manage student enrollments across modules.",
                            },
                            {
                                icon: GraduationCap,
                                title: "Module Enrollment",
                                description:
                                    "Students can enroll in up to 4 active modules with a maximum of 10 students per module.",
                            },
                            {
                                icon: Shield,
                                title: "Access Control",
                                description:
                                    "Administrators can attach teachers to modules and change user roles between admin, teacher, student, and old student.",
                            },
                            {
                                icon: TrendingUp,
                                title: "Progress & Grading",
                                description:
                                    "Teachers set PASS/FAIL status for students, students view completion history with timestamps.",
                            },
                            {
                                icon: CheckCircle,
                                title: "Module History",
                                description:
                                    "Students and old students can view completed modules with their pass/fail status and completion dates.",
                            },
                        ].map((feature, index) => (
                            <ScrollReveal key={index} delay={index * 50}>
                                <InteractiveCard>
                                    <CardHeader>
                                        <div
                                            className={`w-12 h-12 rounded-lg bg-linear-to-br from-primary to-purple-600 flex items-center justify-center mb-4 shadow-lg transition-transform duration-300 ${!prefersReducedMotion && !isMobile ? "group-hover:rotate-12" : ""}`}
                                        >
                                            <feature.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <CardTitle
                                            className={`text-xl transition-colors duration-300 ${!prefersReducedMotion && !isMobile ? "group-hover:text-primary" : ""}`}
                                        >
                                            {feature.title}
                                        </CardTitle>
                                        <CardDescription className="text-base">
                                            {feature.description}
                                        </CardDescription>
                                    </CardHeader>
                                </InteractiveCard>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* User Roles Section */}
            <section className="py-20 md:py-32 bg-linear-to-b from-muted/20 to-background">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold mb-4">
                                User Roles
                            </h2>
                            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                                Four distinct roles with specific
                                responsibilities for managing courses, students,
                                and academic progress.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                        {[
                            {
                                role: "Students",
                                description:
                                    "Enroll in up to 4 modules, track your progress, and view your completion history.",
                                icon: GraduationCap,
                                features: [
                                    "Enroll in available modules",
                                    "View enrollment date and status",
                                    "See completed module history",
                                    "View pass/fail results",
                                ],
                            },
                            {
                                role: "Old Students",
                                description:
                                    "Access your completed module history with pass/fail status and completion dates.",
                                icon: TrendingUp,
                                features: [
                                    "View completed module history",
                                    "See pass/fail status",
                                    "Check completion dates",
                                    "Access archived module records",
                                ],
                            },
                            {
                                role: "Teachers",
                                description:
                                    "View assigned modules, see enrolled students, and set pass/fail grades.",
                                icon: BookOpen,
                                features: [
                                    "View assigned modules",
                                    "See enrolled students",
                                    "Set pass/fail status",
                                    "Timestamp student completion",
                                ],
                            },
                            {
                                role: "Administrators",
                                description:
                                    "Create modules, manage teachers, control enrollments, and assign module access.",
                                icon: Shield,
                                features: [
                                    "Create and toggle modules",
                                    "Create and remove teachers",
                                    "Assign teachers to modules",
                                    "Change user roles and enrollments",
                                ],
                            },
                        ].map((role, index) => (
                            <ScrollReveal key={index} delay={index * 75}>
                                <div className="h-full">
                                    <InteractiveCard>
                                        <CardHeader>
                                            <div
                                                className={`w-16 h-16 rounded-xl bg-linear-to-br from-primary to-purple-600 flex items-center justify-center mb-4 shadow-lg transition-all duration-300 ${!prefersReducedMotion && !isMobile ? "group-hover:scale-110 group-hover:rotate-3" : ""}`}
                                            >
                                                <role.icon className="w-8 h-8 text-white" />
                                            </div>
                                            <CardTitle
                                                className={`text-xl transition-colors duration-300 ${!prefersReducedMotion && !isMobile ? "group-hover:text-primary" : ""}`}
                                            >
                                                {role.role}
                                            </CardTitle>
                                            <CardDescription className="text-base">
                                                {role.description}
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="flex-1">
                                            <ul className="space-y-3">
                                                {role.features.map(
                                                    (feature, featureIndex) => (
                                                        <li
                                                            key={featureIndex}
                                                            className="flex items-center gap-2 group/item"
                                                        >
                                                            <CheckCircle
                                                                className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${!prefersReducedMotion && !isMobile ? "group-hover/item:scale-110" : ""}`}
                                                            />
                                                            <span
                                                                className={`text-sm transition-transform duration-300 ${!prefersReducedMotion && !isMobile ? "group-hover/item:translate-x-1" : ""}`}
                                                            >
                                                                {feature}
                                                            </span>
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        </CardContent>
                                    </InteractiveCard>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Need Help Section */}
            <section className="py-20 md:py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-r from-primary/10 to-purple-600/10" />
                <div className="container mx-auto px-4 relative">
                    <ScrollReveal>
                        <div className="max-w-3xl mx-auto text-center">
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                Need Help?
                            </h2>

                            <p className="text-xl text-muted-foreground mb-10">
                                If you have questions about accessing Synapse
                                VLE or need assistance, please contact your
                                institution&apos;s administrator.
                            </p>

                            <Link href="/auth/login">
                                <Button
                                    size="lg"
                                    className={`text-lg px-8 bg-linear-to-r from-primary to-purple-600 h-14 transition-all duration-300 shadow-lg ${!prefersReducedMotion && !isMobile ? "hover:from-primary/90 hover:to-purple-600/90 hover:scale-105 hover:shadow-xl hover:shadow-primary/30" : ""}`}
                                >
                                    Sign In
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </Link>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border py-12 bg-muted/20">
                <div className="container mx-auto px-4 text-center">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div
                            className={`w-8 h-8 bg-linear-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center transition-transform duration-300 ${!prefersReducedMotion && !isMobile ? "hover:scale-110" : ""}`}
                        >
                            <Sparkles className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <span className="text-xl font-bold">Synapse VLE</span>
                    </div>
                    <p className="text-muted-foreground max-w-md mx-auto mb-8">
                        Internal virtual learning environment for educational
                        institutions.
                    </p>
                    <div className="border-t border-border max-w-xs mx-auto pt-8 text-muted-foreground text-sm">
                        <p>&copy; 2025 Synapse VLE. All rights reserved.</p>
                    </div>
                </div>
            </footer>

            <style jsx global>{`
                @keyframes float {
                    0%,
                    100% {
                        transform: translateY(0px) translateX(0px);
                    }
                    25% {
                        transform: translateY(-20px) translateX(10px);
                    }
                    50% {
                        transform: translateY(-10px) translateX(-10px);
                    }
                    75% {
                        transform: translateY(-30px) translateX(5px);
                    }
                }
                @keyframes float-delayed {
                    0%,
                    100% {
                        transform: translateY(0px) translateX(0px);
                    }
                    33% {
                        transform: translateY(-15px) translateX(-15px);
                    }
                    66% {
                        transform: translateY(-25px) translateX(10px);
                    }
                }
                @keyframes float-slow {
                    0%,
                    100% {
                        transform: translateY(0px) translateX(0px);
                    }
                    50% {
                        transform: translateY(-40px) translateX(20px);
                    }
                }
                @keyframes float-delayed-slow {
                    0%,
                    100% {
                        transform: translateY(0px) translateX(0px);
                    }
                    50% {
                        transform: translateY(-35px) translateX(-15px);
                    }
                }
                @keyframes gradient-x {
                    0%,
                    100% {
                        background-position: 0% 50%;
                    }
                    50% {
                        background-position: 100% 50%;
                    }
                }
                .animate-float {
                    animation: float 20s ease-in-out infinite;
                }
                .animate-float-delayed {
                    animation: float-delayed 25s ease-in-out infinite;
                }
                .animate-float-slow {
                    animation: float-slow 30s ease-in-out infinite;
                }
                .animate-float-delayed-slow {
                    animation: float-delayed-slow 28s ease-in-out infinite;
                }
                .animate-gradient-x {
                    background-size: 200% 200%;
                    animation: gradient-x 5s ease infinite;
                }
            `}</style>
        </div>
    );
}

function InteractiveCard({ children }: { children: React.ReactNode }) {
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);
    const [mouseX, setMouseX] = useState(0);
    const [mouseY, setMouseY] = useState(0);
    const [cardWidth, setCardWidth] = useState(0);
    const [cardHeight, setCardHeight] = useState(0);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(
        typeof window !== "undefined"
            ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
            : false,
    );
    const [isMobile, setIsMobile] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mediaQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );

        const handleChange = (e: MediaQueryListEvent) => {
            setPrefersReducedMotion(e.matches);
        };

        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, []);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(
                window.innerWidth < 768 ||
                    window.innerWidth < window.innerHeight * 1.3,
            );
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (prefersReducedMotion || isMobile) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateXValue = ((y - centerY) / centerY) * -10;
        const rotateYValue = ((x - centerX) / centerX) * 10;

        setRotateX(rotateXValue);
        setRotateY(rotateYValue);
        setMouseX(x);
        setMouseY(y);
    };

    const handleMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
    };

    // Initialize card dimensions on mount
    useEffect(() => {
        if (cardRef.current) {
            setCardWidth(cardRef.current.offsetWidth);
            setCardHeight(cardRef.current.offsetHeight);
        }
    }, []);

    return (
        <div
            className="h-full"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div
                className="relative h-full"
                style={{
                    transform:
                        !prefersReducedMotion && !isMobile
                            ? `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
                            : "none",
                    transition:
                        !prefersReducedMotion && !isMobile
                            ? "transform 0.1s ease-out"
                            : "none",
                }}
            >
                <Card
                    ref={cardRef}
                    className="border-2 group h-full flex flex-col relative overflow-hidden bg-linear-to-br from-background to-muted/20"
                >
                    {/* Mouse-following highlight */}
                    {!prefersReducedMotion && !isMobile && (
                        <div
                            className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{
                                background: `radial-gradient(circle 150px at ${mouseX}px ${mouseY}px, rgba(139, 92, 246, 0.15), transparent)`,
                            }}
                        />
                    )}

                    {/* Opposite highlight */}
                    {!prefersReducedMotion && !isMobile && (
                        <div
                            className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{
                                background: `radial-gradient(circle 150px at ${cardWidth - mouseX}px ${cardHeight - mouseY}px, rgba(168, 85, 247, 0.1), transparent)`,
                            }}
                        />
                    )}

                    {/* Holographic border effect */}
                    {!prefersReducedMotion && !isMobile && (
                        <>
                            <div className="absolute inset-0 rounded-lg border border-primary/20 group-hover:border-primary/40 transition-colors duration-500 pointer-events-none" />
                            <div className="absolute inset-[2px] rounded-lg border border-purple-500/20 group-hover:border-purple-500/40 transition-colors duration-500 pointer-events-none" />
                            <div className="absolute inset-[4px] rounded-lg border border-pink-500/20 group-hover:border-pink-500/40 transition-colors duration-500 pointer-events-none" />
                        </>
                    )}

                    {/* Holographic inset glow */}
                    {!prefersReducedMotion && !isMobile && (
                        <div className="absolute inset-0 rounded-lg bg-linear-to-br from-primary/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    )}

                    {/* Inner glow effect */}
                    <div className="absolute inset-0 rounded-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.1),inset_0_-1px_0_rgba(0,0,0,0.1)] pointer-events-none" />

                    {children}
                </Card>
            </div>
        </div>
    );
}
