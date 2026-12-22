"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({
    children,
}: {
    children: React.ReactNode;
}) {
    const { isAuthenticated, loading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!loading && !isAuthenticated) {
            router.replace(
                `/login?callbackUrl=${encodeURIComponent(pathname)}`
            );
        }
    }, [loading, isAuthenticated, pathname, router]);

    if (loading || !isAuthenticated) return null;

    return <>{children}</>;
}
