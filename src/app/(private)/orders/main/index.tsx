"use client";
import { useEffect, useRef, useState } from "react";
import SearchFilters from "./SearchFilters";
import Orders from "./orders";
import { OrderType } from "@/types/order/order";
import getOrders from "@/api/(access_token)/order/order";

export default function MyOrders() {
    {
        /*fetch it here or page.tsx will give it to you */
    }
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");

    const [orders, setOrders] = useState<OrderType[]>([]);

    const controllerRef = useRef<AbortController | null>(null);

    useEffect(() => {
        const timeout = setTimeout(async () => {
            controllerRef.current?.abort();

            const controller = new AbortController();
            controllerRef.current = controller;

            try {
                const result: OrderType[] = await getOrders(
                    search,
                    status,
                    controller.signal,
                );

                if (!controller.signal.aborted) {
                    setOrders(result);
                }
            } catch (error) {
                if (error instanceof Error && error.name !== "AbortError") {
                    console.error("Failed to fetch orders:", error);
                }
            } finally {
                if (controllerRef.current === controller) {
                    controllerRef.current = null;
                }
            }
        }, 500);

        return () => {
            clearTimeout(timeout);
            controllerRef.current?.abort();
        };
    }, [search, status]);

    return (
        <div className="flex flex-col gap-10">
            <SearchFilters
                search={search}
                setSearch={setSearch}
                status={status}
                setStatus={setStatus}
            />
            <Orders orders={orders} />
        </div>
    );
}
