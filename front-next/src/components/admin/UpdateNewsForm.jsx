"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { updateNews } from "../../services/news.js";
import { getArticleHref } from "../../utils/articleUrls.js";
import { useAuth } from "../../contexts/AuthContext.jsx";

export function UpdateNewsForm({ news }) {
    const { state } = useAuth();
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    if (!state.isConnected) {
        return (
            <p>
                Vous devez être connecté pour modifier cette actualité.
            </p>
        );
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const form = e.currentTarget;
        const file = form.img_url.files?.[0];

        const formData = new FormData();

        formData.append(
            "titre",
            form.titre.value.trim()
        );

        formData.append(
            "category",
            form.category.value
        );

        formData.append(
            "description",
            form.description.value.trim()
        );

        if (file) {
            formData.append(
                "img_url",
                file
            );
        }

        setLoading(true);
        setMessage("");

        const response = await updateNews(
            news.uuid,
            formData
        );

        setLoading(false);

        if (!response.ok) {
            setMessage(
                response.data?.error ||
                "Impossible de modifier l'actualité."
            );
            return;
        }

        router.push(getArticleHref({ ...news, ...response.data }));

        router.refresh();
    }

    return (
        <form
            className="createForm"
            onSubmit={handleSubmit}
        >
            <div>
                <label htmlFor="titre">
                    Titre
                </label>

                <input
                    id="titre"
                    name="titre"
                    type="text"
                    defaultValue={news.titre || ""}
                    required
                />
            </div>

            <div>
                <label htmlFor="category">
                    Catégorie
                </label>

                <select
                    id="category"
                    name="category"
                    defaultValue={news.category || ""}
                    required
                >
                    <option value="">
                        Choisir une catégorie
                    </option>

                    <option value="mobilier">
                        Mobilier
                    </option>

                    <option value="bibelot">
                        Bibelot
                    </option>

                    <option value="militaria">
                        Militaria
                    </option>

                    <option value="livre">
                        Livre
                    </option>

                    <option value="numismatique">
                        Numismatique
                    </option>

                    <option value="tableau">
                        Tableau
                    </option>

                    <option value="carte-postale">
                        Carte postale
                    </option>

                    <option value="divers">
                        Divers
                    </option>
                </select>
            </div>

            <div>
                <label htmlFor="description">
                    Description
                </label>

                <textarea
                    id="description"
                    name="description"
                    defaultValue={news.description || ""}
                    required
                />
            </div>

            <div>
                <label htmlFor="img_url">
                    Remplacer l'image
                </label>

                <input
                    id="img_url"
                    name="img_url"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                />

                <p>
                    Laisse vide pour conserver l'image actuelle.
                </p>
            </div>

            {message && (
                <p className="admin-message">
                    {message}
                </p>
            )}

            <button
                type="submit"
                className="btn"
                disabled={loading}
            >
                {loading
                    ? "Modification..."
                    : "Enregistrer"
                }
            </button>
        </form>
    );
}