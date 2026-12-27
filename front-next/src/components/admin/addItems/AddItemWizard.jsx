"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
    createItem,
    addImage
} from "../../../services/items.js";

import {
    isUserConnected
} from "../../../services/users.js";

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

const initialForm = {
    name: "",
    price: "",
    artist: "",
    state: "",
    matiere: "",
    longeur: "",
    largeur: "",
    hauteur: "",
    diam: "",
    profondeur: "",
    style: "",
    epoque: "",
    year: "",
    category: "",
    description: "",
    isNew: false
};

export function AddItemWizard() {
    const router = useRouter();

    const [step, setStep] = useState(1);
    const [form, setForm] = useState(initialForm);
    const [images, setImages] = useState([]);

    const [createdItem, setCreatedItem] = useState(null);

    const [loading, setLoading] = useState(false);
    const [checkingAuth, setCheckingAuth] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        checkAuth();
    }, []);

    async function checkAuth() {
        try {
            const response = await isUserConnected();

            if (!response.ok || !response.data?.isUser) {
                router.replace("/auth");
                return;
            }

            setCheckingAuth(false);

        } catch (error) {
            console.error("CHECK AUTH ERROR :", error);
            router.replace("/auth");
        }
    }

    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: type === "checkbox"
                ? checked
                : value
        }));
    }

    function nextStep() {
        setMessage("");

        if (step === 1) {
            if (
                !form.name.trim() ||
                !form.price ||
                !form.category
            ) {
                setMessage(
                    "Le nom, le prix et la catégorie sont obligatoires."
                );

                return;
            }

            const price = Number(form.price);

            if (
                Number.isNaN(price) ||
                price < 0
            ) {
                setMessage(
                    "Le prix doit être valide."
                );

                return;
            }
        }

        setStep(prev => Math.min(prev + 1, 4));
    }

    function previousStep() {
        setMessage("");
        setStep(prev => Math.max(prev - 1, 1));
    }

    async function handleCreateItem() {
        if (createdItem) {
            setStep(4);
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const data = {
                name: form.name.trim(),
                price: Number(form.price),

                artist:
                    form.artist.trim() || null,

                state:
                    form.state.trim() || null,

                matiere:
                    form.matiere.trim() || null,

                longeur:
                    form.longeur.trim() || null,

                largeur:
                    form.largeur.trim() || null,

                hauteur:
                    form.hauteur.trim() || null,

                diam:
                    form.diam.trim() || null,

                profondeur:
                    form.profondeur.trim() || null,

                style:
                    form.style.trim() || null,

                epoque:
                    form.epoque.trim() || null,

                year:
                    form.year.trim() || null,

                category:
                    form.category,

                description:
                    form.description.trim() || null,

                isNew:
                    form.isNew
            };

            const response = await createItem(data);

            if (!response.ok) {
                setMessage(
                    response.data?.error ||
                    response.data?.msg ||
                    "Impossible de créer l'objet."
                );

                return;
            }

            const uuid = response.data?.uuid;
            const slug = response.data?.slug;
            const category =
                response.data?.category ||
                form.category;

            if (!uuid) {
                setMessage(
                    "L'objet a été créé mais son UUID n'a pas été renvoyé."
                );

                return;
            }

            setCreatedItem({
                uuid,
                slug,
                category
            });

            setStep(4);

        } catch (error) {
            console.error(
                "CREATE ITEM ERROR :",
                error
            );

            setMessage(
                "Une erreur est survenue pendant la création de l'objet."
            );

        } finally {
            setLoading(false);
        }
    }

    function handleImages(e) {
        const files = Array.from(
            e.target.files || []
        );

        setImages(files);
    }

async function handleUploadImages() {
    if (!createdItem?.uuid) {
        setMessage(
            "Impossible d'ajouter les images : objet introuvable."
        );

        return;
    }

    if (!images.length) {
        redirectToItem();
        return;
    }

    setLoading(true);
    setMessage("");

    try {
        const formData = new FormData();

        /*
         * On ajoute toutes les images
         * dans le même FormData.
         */
        images.forEach(image => {
            formData.append(
                "img_url",
                image
            );
        });

        /*
         * Une seule requête HTTP
         * pour toutes les images.
         */
        const response = await addImage(
            createdItem.uuid,
            formData
        );

        if (!response.ok) {
            setMessage(
                response.data?.error ||
                response.data?.msg ||
                "Impossible d'ajouter les images."
            );

            return;
        }

        redirectToItem();

    } catch (error) {
        console.error(
            "UPLOAD ITEM IMAGES ERROR :",
            error
        );

        setMessage(
            "Une erreur est survenue pendant l'envoi des images."
        );

    } finally {
        setLoading(false);
    }
}

    function redirectToItem() {
        if (!createdItem) {
            router.push("/");
            return;
        }

        const categoryUrl =
            categoryUrlMap[
                createdItem.category
            ];

        /*
         * Nouvelle URL SEO avec slug
         */
        if (
            categoryUrl &&
            createdItem.slug
        ) {
            router.push(
                `/objets/${categoryUrl}/${createdItem.slug}`
            );

            router.refresh();
            return;
        }

        /*
         * Sécurité temporaire tant que
         * toutes les nouvelles routes
         * ne sont pas terminées.
         */
        if (categoryUrl) {
            router.push(
                `/objets/${categoryUrl}`
            );

            router.refresh();
            return;
        }

        router.push("/");
    }

    if (checkingAuth) {
        return (
            <div className="adminLoading">
                Vérification...
            </div>
        );
    }

    return (
        <div className="addItemWizard">

            <div className="addItemWizard__steps">
                <span
                    className={
                        step === 1
                            ? "active"
                            : ""
                    }
                >
                    1
                </span>

                <span
                    className={
                        step === 2
                            ? "active"
                            : ""
                    }
                >
                    2
                </span>

                <span
                    className={
                        step === 3
                            ? "active"
                            : ""
                    }
                >
                    3
                </span>

                <span
                    className={
                        step === 4
                            ? "active"
                            : ""
                    }
                >
                    4
                </span>
            </div>

            {message && (
                <p className="admin-message">
                    {message}
                </p>
            )}

            {/* ======================
                ÉTAPE 1
            ====================== */}

            {step === 1 && (
                <div className="createForm">
                    <h2>
                        Informations principales
                    </h2>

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

                    <button
                        type="button"
                        className="btn"
                        onClick={nextStep}
                    >
                        Suivant
                    </button>
                </div>
            )}

            {/* ======================
                ÉTAPE 2
            ====================== */}

            {step === 2 && (
                <div className="createForm">
                    <h2>
                        Caractéristiques
                    </h2>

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

                    <div className="wizardButtons">
                        <button
                            type="button"
                            className="btn"
                            onClick={previousStep}
                        >
                            Précédent
                        </button>

                        <button
                            type="button"
                            className="btn"
                            onClick={nextStep}
                        >
                            Suivant
                        </button>
                    </div>
                </div>
            )}

            {/* ======================
                ÉTAPE 3
            ====================== */}

            {step === 3 && (
                <div className="createForm">
                    <h2>
                        Dimensions et description
                    </h2>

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
                            onClick={previousStep}
                            disabled={loading}
                        >
                            Précédent
                        </button>

                        <button
                            type="button"
                            className="btn"
                            onClick={handleCreateItem}
                            disabled={loading}
                        >
                            {loading
                                ? "Création..."
                                : "Créer l'objet"
                            }
                        </button>
                    </div>
                </div>
            )}

            {/* ======================
                ÉTAPE 4
            ====================== */}

            {step === 4 && (
                <div className="createForm">
                    <h2>
                        Images
                    </h2>

                    <p>
                        L'objet a été créé.
                        Tu peux maintenant ajouter
                        une ou plusieurs images.
                    </p>

                    <div>
                        <label htmlFor="images">
                            Images
                        </label>

                        <input
                            id="images"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            multiple
                            onChange={handleImages}
                        />
                    </div>

                    {images.length > 0 && (
                        <div className="addItemWizard__selectedImages">
                            <p>
                                {images.length} image
                                {images.length > 1
                                    ? "s"
                                    : ""
                                } sélectionnée
                                {images.length > 1
                                    ? "s"
                                    : ""
                                }
                            </p>

                            <ul>
                                {images.map(image => (
                                    <li
                                        key={`${image.name}-${image.size}`}
                                    >
                                        {image.name}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="wizardButtons">
                        <button
                            type="button"
                            className="btn"
                            onClick={redirectToItem}
                            disabled={loading}
                        >
                            Terminer sans image
                        </button>

                        <button
                            type="button"
                            className="btn"
                            onClick={handleUploadImages}
                            disabled={
                                loading ||
                                !images.length
                            }
                        >
                            {loading
                                ? "Envoi..."
                                : "Ajouter les images"
                            }
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}