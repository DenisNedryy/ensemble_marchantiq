"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { createNews } from "../../services/news";
import { getArticleHref } from "../../utils/articleUrls.js";
import { isUserConnected } from "../../services/users";

export function AddNewsForm() {
    const [authorized, setAuthorized] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const router = useRouter();

    useEffect(() => {
        async function checkAuth() {
            const response = await isUserConnected();

            if (!response.ok || !response.data?.isUser) {
                router.replace("/auth");
                return;
            }

            setAuthorized(true);
        }

        checkAuth();
    }, [router]);

    async function handleSubmit(e) {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);

        setLoading(true);
        setMessage("");

        const response = await createNews(formData);

        setLoading(false);

        if (!response.ok) {
            setMessage(
                response.data?.error ||
                "Impossible de créer l'actualité."
            );
            return;
        }

        router.push(getArticleHref(response.data));
        router.refresh();
    }

    if (!authorized) {
        return <p>Vérification de la connexion...</p>;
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
                    type="text"
                    name="titre"
                    placeholder="ex : Monnaies grecques antiques"
                    required
                />
            </div>

            <div>
                <label htmlFor="img_url">
                    Image principale
                </label>

                <input
                    id="img_url"
                    type="file"
                    name="img_url"
                    accept="image/jpeg,image/png,image/webp"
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
                    required
                >
                    <option value="mobilier">Mobilier</option>
                    <option value="bibelot">Bibelot</option>
                    <option value="militaria">Militaria</option>
                    <option value="livre">Livre</option>
                    <option value="numismatique">Numismatique</option>
                    <option value="tableau">Tableau</option>
                    <option value="carte-postale">Carte postale</option>
                    <option value="divers">Divers</option>
                </select>
            </div>

            <div>
                <label htmlFor="description">
                    Description
                </label>

                <textarea
                    id="description"
                    name="description"
                    placeholder="Description de l'article"
                    required
                />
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
                    ? "Création..."
                    : "Créer l'actualité"
                }
            </button>
        </form>
    );
}