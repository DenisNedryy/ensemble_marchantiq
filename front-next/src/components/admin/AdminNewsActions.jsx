"use client";

import Link from "next/link";
import { useAuth } from "../../contexts/AuthContext.jsx";

export function AdminNewsActions() {
    const { state } = useAuth();

    if (!state.isConnected) return null;

    return (
        <div className="adminNewsActions">
            <Link href="/admin/addNews">
                <button
                    type="button"
                    className="btn"
                >
                    Ajouter une actualité
                </button>
            </Link>
        </div>
    );
}