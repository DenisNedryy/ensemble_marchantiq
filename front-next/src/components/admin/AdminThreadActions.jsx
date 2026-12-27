"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "../../contexts/AuthContext.jsx";
import {
    updateThread,
    deleteThread,
    addThreadImage
} from "../../services/threads.js";

export function AdminThreadActions({ thread }) {
    const { state } = useAuth();
    const router = useRouter();

    const [editMode, setEditMode] = useState(false);
    const [imageMode, setImageMode] = useState(false);
    const [loading, setLoading] = useState(false);

    if (!state.isConnected) return null;

    async function handleUpdate(e) {
        e.preventDefault();

        const form = e.currentTarget;

        const response = await updateThread(thread.uuid, {
            sous_titre: form.sous_titre.value.trim(),
            description: form.description.value.trim()
        });

        if (!response.ok) {
            alert("Impossible de modifier le chapitre.");
            return;
        }

        setEditMode(false);
        router.refresh();
    }

    async function handleDelete() {
        const confirmation = window.confirm(
            "Voulez-vous vraiment supprimer ce chapitre ?"
        );

        if (!confirmation) return;

        setLoading(true);

        const response = await deleteThread(thread.uuid);

        setLoading(false);

        if (!response.ok) {
            alert("Impossible de supprimer le chapitre.");
            return;
        }

        router.refresh();
    }

    async function handleAddImage(e) {
        e.preventDefault();

        const form = e.currentTarget;
        const file = form.img_url.files?.[0];

        if (!file) return;

        const formData = new FormData();

        formData.append("img_url", file);
        formData.append(
            "commentaire",
            form.commentaire.value.trim()
        );

        setLoading(true);

        const response = await addThreadImage(
            thread.uuid,
            formData
        );

        setLoading(false);

        if (!response.ok) {
            alert("Impossible d'ajouter l'image.");
            return;
        }

        form.reset();
        setImageMode(false);
        router.refresh();
    }

    return (
        <div className="adminThreadActions">
            <div className="adminThreadActions__buttons">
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
                    onClick={() => setImageMode(prev => !prev)}
                >
                    Ajouter une image
                </button>

                <button
                    type="button"
                    className="btn"
                    disabled={loading}
                    onClick={handleDelete}
                >
                    Supprimer
                </button>
            </div>

            {editMode && (
                <form
                    className="createForm"
                    onSubmit={handleUpdate}
                >
                    <div>
                        <label>Sous-titre</label>

                        <input
                            type="text"
                            name="sous_titre"
                            defaultValue={thread.sous_titre || ""}
                            required
                        />
                    </div>

                    <div>
                        <label>Description</label>

                        <textarea
                            name="description"
                            defaultValue={thread.description || ""}
                            required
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
                    >
                        Enregistrer
                    </button>
                </form>
            )}

            {imageMode && (
                <form
                    className="createForm"
                    onSubmit={handleAddImage}
                >
                    <div>
                        <label>Image</label>

                        <input
                            type="file"
                            name="img_url"
                            accept="image/jpeg,image/png,image/webp"
                            required
                        />
                    </div>

                    <div>
                        <label>Légende</label>

                        <input
                            type="text"
                            name="commentaire"
                            placeholder="Légende de l'image"
                        />
                    </div>

                    <button
                        type="button"
                        className="btn"
                        onClick={() => setImageMode(false)}
                    >
                        Annuler
                    </button>

                    <button
                        type="submit"
                        className="btn"
                        disabled={loading}
                    >
                        {loading ? "Ajout..." : "Ajouter"}
                    </button>
                </form>
            )}
        </div>
    );
}