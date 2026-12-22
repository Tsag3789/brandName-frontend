import { saveProduct, unSaveProduct } from "@/api/(access_token)/saved";
import { useSaved } from "@/context/saved-context";

export default function useSave() {
    const { setSaved } = useSaved();

    async function save(product_id: string, isSaved: boolean) {
        // Optimistic update
        setSaved((prev) => {
            const next = new Set(prev);

            if (isSaved) {
                next.delete(product_id);
            } else {
                next.add(product_id);
            }

            return next;
        });

        try {
            if (isSaved) {
                await unSaveProduct(product_id);
            } else {
                await saveProduct(product_id);
            }
        } catch (error) {
            // Rollback optimistic update
            setSaved((prev) => {
                const next = new Set(prev);

                if (isSaved) {
                    next.add(product_id);
                } else {
                    next.delete(product_id);
                }

                return next;
            });

            throw error;
        }
    }

    return save;
}
