"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "../../contexts/AuthContext.jsx";
import {
    updateThreadImage,
    deleteThreadImage
} from "../../services/threads.js";

export function AdminThreadImageActions({ image }) {
    const { state } = useAuth();
    const router = useRouter();

    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(false);

    if (!state.isConnected) return null;

    async function handleUpdate(e) {
        e.preventDefault();

        const form = e.currentTarget;
        const file = form.img_url.files?.[0];

        const formData = new FormData();

        if (file) {
            formData.append("img_url", file);
        }

        formData.append(
            "commentaire",
            form.commentaire.value.trim()
        );

        setLoading(true);

        const response = await updateThreadImage(
            image.uuid,
            formData
        );

        setLoading(false);

        if (!response.ok) {
            alert("Impossible de modifier l'image.");
            return;
        }

        setEditMode(false);
        router.refresh();
    }

    async function handleDelete() {
        const confirmation = window.confirm(
            "Voulez-vous vraiment supprimer cette image ?"
        );

        if (!confirmation) return;

        setLoading(true);

        const response = await deleteThreadImage(image.uuid);

        setLoading(false);

        if (!response.ok) {
            alert("Impossible de supprimer l'image.");
            return;
        }

        router.refresh();
    }

    return (
        <div className="adminThreadImageActions">
            <button
                type="button"
                className="btn"
                onClick={() => setEditMode(prev => !prev)}
            >
                Modifier
            </button>

            <button
                type="button"
                className="btn"
                disabled={loading}
                onClick={handleDelete}
            >
                Supprimer
            </button>

            {editMode && (
                <form
                    className="createForm"
                    onSubmit={handleUpdate}
                >
                    <div>
                        <label>Nouvelle image</label>

                        <input
                            type="file"
                            name="img_url"
                            accept="image/jpeg,image/png,image/webp"
                        />
                    </div>

                    <div>
                        <label>Légende</label>

                        <input
                            type="text"
                            name="commentaire"
                            defaultValue={image.commentaire || ""}
                        />
                    </div>

                    <button
                        type="button"
                        className="btn"
                        onClick={() => setEditMode(false)}
                    >
                        Annuler
                    </button>

                    <button
                        type="submit"
                        className="btn"
                        disabled={loading}
                    >
                        Enregistrer
                    </button>
                </form>
            )}
        </div>
    );
}