"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "../../contexts/AuthContext.jsx";
import { createThread } from "../../services/threads.js";

export function AddThreadForm({ newsUuid }) {
    const [displayForm, setDisplayForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const { state } = useAuth();
    const router = useRouter();

    if (!state.isConnected) return null;

    async function handleSubmit(e) {
        e.preventDefault();

        const form = e.currentTarget;

        const data = {
            sous_titre: form.sous_titre.value.trim(),
            description: form.description.value.trim()
        };

        if (!data.sous_titre || !data.description) return;

        setLoading(true);
        setMessage("");

        const response = await createThread(newsUuid, data);

        setLoading(false);

        if (!response.ok) {
            setMessage(
                response.data?.error ||
                "Impossible de créer le chapitre."
            );

            return;
        }

        form.reset();
        setDisplayForm(false);

        router.refresh();
    }

    return (
        <div className="adminThreadActions">
            {!displayForm ? (
                <button
                    type="button"
                    className="btn"
                    onClick={() => setDisplayForm(true)}
                >
                    Ajouter un chapitre
                </button>
            ) : (
                <form
                    className="createForm"
                    onSubmit={handleSubmit}
                >
                    <div>
                        <label htmlFor="sous_titre">
                            Titre du chapitre
                        </label>

                        <input
                            id="sous_titre"
                            type="text"
                            name="sous_titre"
                            placeholder="ex : Monnaies gauloises"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="description-thread">
                            Description
                        </label>

                        <textarea
                            id="description-thread"
                            name="description"
                            required
                        />
                    </div>

                    {message && (
                        <p className="admin-message">
                            {message}
                        </p>
                    )}

                    <button
                        type="button"
                        className="btn"
                        onClick={() => setDisplayForm(false)}
                    >
                        Annuler
                    </button>

                    <button
                        type="submit"
                        className="btn"
                        disabled={loading}
                    >
                        {loading
                            ? "Création..."
                            : "Créer le chapitre"
                        }
                    </button>
                </form>
            )}
        </div>
    );
}