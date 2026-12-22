
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import { UserType } from "@/types/user/user";
import { getUser } from "@/api/(access_token)/profile/user";

type AuthContextType = {
    isAuthenticated: boolean;
    loading: boolean;
    user: UserType | null;
    setUser : React.Dispatch<React.SetStateAction<UserType | null>>;
    setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<UserType | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        async function initializeAuth() {
            try {
                const user = await getUser(controller.signal);

                if (controller.signal.aborted) return;

                setUser(user);
                setIsAuthenticated(true);
            } catch (error) {
                if (
                    error instanceof Error &&
                    error.name === "AbortError"
                ) {
                    return;
                }

                setUser(null);
                setIsAuthenticated(false);
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        initializeAuth();

        return () => controller.abort();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                loading,
                user,
                setUser,
                setIsAuthenticated,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
}
