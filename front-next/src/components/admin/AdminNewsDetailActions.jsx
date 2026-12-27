"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useAuth } from "../../contexts/AuthContext.jsx";
import { deleteNews } from "../../services/news.js";

export function AdminNewsDetailActions({ news }) {
    const { state } = useAuth();
    const router = useRouter();

    if (!state.isConnected) return null;

    async function handleDelete() {
        const confirmation = window.confirm(
            `Voulez-vous vraiment supprimer l'actualité "${news.titre}" ?`
        );

        if (!confirmation) return;

        const response = await deleteNews(news.uuid);

        if (!response.ok) {
            alert(
                response.data?.error ||
                "Impossible de supprimer l'actualité."
            );
            return;
        }

        router.push("/news");
        router.refresh();
    }

    return (
        <div className="adminNewsDetailActions">
            <Link href={`/admin/updateNews/${news.uuid}`}>
                <button type="button" className="btn">
                    Modifier l'actualité
                </button>
            </Link>

            <button
                type="button"
                className="btn"
                onClick={handleDelete}
            >
                Supprimer l'actualité
            </button>
        </div>
    );
}