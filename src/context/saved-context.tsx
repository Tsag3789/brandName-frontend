"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { useAuth } from "./auth-context";
import { getSaved } from "@/api/(access_token)/saved";



type SavedContextType = {
    saved: Set<string>;
    setSaved: React.Dispatch<React.SetStateAction<Set<string>>>;
    savedLoading: boolean;
};

const SavedContext = createContext<SavedContextType | null>(null);

export function SavedProvider({ children }: { children: React.ReactNode }) {
    const [saved, setSaved] = useState<Set<string>>(() => new Set());
    const [savedLoading, setSavedLoading] = useState(false);

    const { isAuthenticated, loading } = useAuth();

    useEffect(() => {
        if (loading) return;

        if (!isAuthenticated) {
            setSaved(() => new Set());
            setSavedLoading(false);
            return;
        }

        let ignore = false;

        async function fetchSaved() {
            setSavedLoading(true);

            try {
                const result = await getSaved();

                console.log("API response:", result);

                if (!ignore) {
                    setSaved(() => {
                        const set = new Set<string>()

                        for (const { product_id } of result){
                            set.add(product_id)
                        }
                        return set
                    });
                }
            } catch (error) {
                if (!ignore) {
                    console.error("Failed to fetch saved products:", error);
                }
            } finally {
                if (!ignore) {
                    setSavedLoading(false);
                }
            }
        }

        fetchSaved();

        return () => {
            ignore = true;
        };
    }, [isAuthenticated, loading]);

    useEffect(() => {
        console.log("Saved products updated:", saved);
    }, [saved]);

    return (
        <SavedContext.Provider
            value={{
                saved,
                setSaved,
                savedLoading,
            }}
        >
            {children}
        </SavedContext.Provider>
    );
}

export function useSaved() {
    const context = useContext(SavedContext);

    if (!context) {
        throw new Error("Must be used within SavedProvider");
    }

    return context;
}
