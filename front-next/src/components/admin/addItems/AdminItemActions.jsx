"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "../../../contexts/AuthContext.jsx";
import { deleteItem } from "../../../services/items.js";


export function AdminItemActions({ uuid, category }) {
    const { state } = useAuth();
    const router = useRouter();

    if (!state.isConnected) return null;

    function handleUpdate() {
        router.push(`/admin/updateItems/${uuid}`);
    }

    async function handleDelete() {
        const confirmation = window.confirm(
            "Voulez-vous vraiment supprimer cet objet ?"
        );

        if (!confirmation) return;

        const response = await deleteItem(uuid);

        if (!response.ok) {
            alert("Impossible de supprimer l'objet.");
            return;
        }

        router.push(`/items/${category}`);
        router.refresh();
    }

    return (
        <div className="itemsDetails__text__buttons">
            <i
                className="fa-solid fa-pen btn-modify-items"
                onClick={handleUpdate}
            />

            <i
                className="fa-solid fa-trash btn-delete-items"
                onClick={handleDelete}
            />
        </div>
    );
}