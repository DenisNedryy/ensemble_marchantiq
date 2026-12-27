"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
    updateItem
} from "../../services/items.js";

const categoryUrlMap = {
    mobilier: "mobilier",
    bibelot: "bibelots",
    militaria: "militaria",
    livre: "livres",
    numismatique: "numismatique",
    tableau: "tableaux",
    "carte-postale": "cartes-postales",
    divers: "divers"
};

export function UpdateItemForm({ item }) {
    const router = useRouter();

    const [loading, setLoading] =
        useState(false);

    const [message, setMessage] =
        useState("");

    const [form, setForm] =
        useState({
            name:
                item.name || "",

            price:
                item.price ?? "",

            artist:
                item.artist || "",

            state:
                item.state || "",

            matiere:
                item.matiere || "",

            longeur:
                item.longeur || "",

            largeur:
                item.largeur || "",

            hauteur:
                item.hauteur || "",

            diam:
                item.diam || "",

            profondeur:
                item.profondeur || "",

            style:
                item.style || "",

            epoque:
                item.epoque || "",

            year:
                item.year || "",

            category:
                item.category || "",

            description:
                item.description || "",

            isNew:
                item.isNew === 1 ||
                item.isNew === true
        });


    function handleChange(e) {
        const {
            name,
            value,
            type,
            checked
        } = e.target;

        setForm(prev => ({
            ...prev,

            [name]:
                type === "checkbox"
                    ? checked
                    : value
        }));
    }


    async function handleSubmit(e) {
        e.preventDefault();

        setMessage("");

        if (
            !form.name.trim() ||
            form.price === "" ||
            !form.category
        ) {
            setMessage(
                "Le nom, le prix et la catégorie sont obligatoires."
            );

            return;
        }

        const price =
            Number(form.price);

        if (
            Number.isNaN(price) ||
            price < 0
        ) {
            setMessage(
                "Le prix doit être valide."
            );

            return;
        }

        setLoading(true);

        try {
            const data = {
                name:
                    form.name.trim(),

                price,

                artist:
                    form.artist.trim() ||
                    null,

                state:
                    form.state.trim() ||
                    null,

                matiere:
                    form.matiere.trim() ||
                    null,

                longeur:
                    form.longeur.trim() ||
                    null,

                largeur:
                    form.largeur.trim() ||
                    null,

                hauteur:
                    form.hauteur.trim() ||
                    null,

                diam:
                    form.diam.trim() ||
                    null,

                profondeur:
                    form.profondeur.trim() ||
                    null,

                style:
                    form.style.trim() ||
                    null,

                epoque:
                    form.epoque.trim() ||
                    null,

                year:
                    form.year.trim() ||
                    null,

                category:
                    form.category,

                description:
                    form.description.trim() ||
                    null,

                isNew:
                    form.isNew
            };

            const response =
                await updateItem(
                    item.uuid,
                    data
                );

            if (!response.ok) {
                setMessage(
                    response.data?.error ||
                    response.data?.msg ||
                    "Impossible de modifier l'objet."
                );

                return;
            }

            const categoryUrl =
                categoryUrlMap[
                    response.data?.category ||
                    form.category
                ];

            const slug =
                response.data?.slug ||
                item.slug;

            if (
                categoryUrl &&
                slug
            ) {
                router.push(
                    `/objets/${categoryUrl}/${slug}`
                );

                router.refresh();

                return;
            }

            router.push("/");

        } catch (error) {
            console.error(
                "UPDATE ITEM ERROR :",
                error
            );

            setMessage(
                "Une erreur est survenue pendant la modification."
            );

        } finally {
            setLoading(false);
        }
    }


    return (
        <form
            className="createForm updateItemForm"
            onSubmit={handleSubmit}
        >

            {message && (
                <p className="admin-message">
                    {message}
                </p>
            )}


            <div>
                <label htmlFor="name">
                    Nom de l'objet
                </label>

                <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    required
                />
            </div>


            <div>
                <label htmlFor="price">
                    Prix
                </label>

                <input
                    id="price"
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={handleChange}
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
                    value={form.category}
                    onChange={handleChange}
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
                <label>
                    <input
                        name="isNew"
                        type="checkbox"
                        checked={form.isNew}
                        onChange={handleChange}
                    />

                    Nouvel objet
                </label>
            </div>


            <div>
                <label htmlFor="artist">
                    Artiste / fabricant
                </label>

                <input
                    id="artist"
                    name="artist"
                    type="text"
                    value={form.artist}
                    onChange={handleChange}
                />
            </div>


            <div>
                <label htmlFor="state">
                    État
                </label>

                <input
                    id="state"
                    name="state"
                    type="text"
                    value={form.state}
                    onChange={handleChange}
                />
            </div>


            <div>
                <label htmlFor="matiere">
                    Matière
                </label>

                <input
                    id="matiere"
                    name="matiere"
                    type="text"
                    value={form.matiere}
                    onChange={handleChange}
                />
            </div>


            <div>
                <label htmlFor="style">
                    Style
                </label>

                <input
                    id="style"
                    name="style"
                    type="text"
                    value={form.style}
                    onChange={handleChange}
                />
            </div>


            <div>
                <label htmlFor="epoque">
                    Époque
                </label>

                <input
                    id="epoque"
                    name="epoque"
                    type="text"
                    value={form.epoque}
                    onChange={handleChange}
                />
            </div>


            <div>
                <label htmlFor="year">
                    Année
                </label>

                <input
                    id="year"
                    name="year"
                    type="text"
                    value={form.year}
                    onChange={handleChange}
                />
            </div>


            <div>
                <label htmlFor="longeur">
                    Longueur
                </label>

                <input
                    id="longeur"
                    name="longeur"
                    type="text"
                    value={form.longeur}
                    onChange={handleChange}
                />
            </div>


            <div>
                <label htmlFor="largeur">
                    Largeur
                </label>

                <input
                    id="largeur"
                    name="largeur"
                    type="text"
                    value={form.largeur}
                    onChange={handleChange}
                />
            </div>


            <div>
                <label htmlFor="hauteur">
                    Hauteur
                </label>

                <input
                    id="hauteur"
                    name="hauteur"
                    type="text"
                    value={form.hauteur}
                    onChange={handleChange}
                />
            </div>


            <div>
                <label htmlFor="diam">
                    Diamètre
                </label>

                <input
                    id="diam"
                    name="diam"
                    type="text"
                    value={form.diam}
                    onChange={handleChange}
                />
            </div>


            <div>
                <label htmlFor="profondeur">
                    Profondeur
                </label>

                <input
                    id="profondeur"
                    name="profondeur"
                    type="text"
                    value={form.profondeur}
                    onChange={handleChange}
                />
            </div>


            <div>
                <label htmlFor="description">
                    Description
                </label>

                <textarea
                    id="description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                />
            </div>


            <div className="wizardButtons">

                <button
                    type="button"
                    className="btn"
                    onClick={() =>
                        router.back()
                    }
                    disabled={loading}
                >
                    Annuler
                </button>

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

            </div>

        </form>
    );
}