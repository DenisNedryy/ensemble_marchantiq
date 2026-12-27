"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "../../contexts/AuthContext";

import {
    addImage,
    updateItemImage,
    deleteItemImg
} from "../../services/items";

const HOST =
    process.env.NEXT_PUBLIC_API_HOST;


export function ItemGallery({
    images = [],
    itemName,
    itemUuid
}) {
    const [current, setCurrent] =
        useState(0);

    const [loading, setLoading] =
        useState(false);

    const addInputRef =
        useRef(null);

    const updateInputRef =
        useRef(null);

    const { state } =
        useAuth();

    const router =
        useRouter();

    const currentImage =
        images[current];


    /*
     * =========================
     * NAVIGATION CARROUSEL
     * =========================
     */

    function turnLeft() {
        setCurrent(prev =>
            prev > 0
                ? prev - 1
                : 0
        );
    }


    function turnRight() {
        setCurrent(prev =>
            prev < images.length - 1
                ? prev + 1
                : prev
        );
    }


    /*
     * =========================
     * OUVRIR IMAGE
     * =========================
     */

    function openImage() {
        if (!currentImage) {
            return;
        }

        window.open(
            `${HOST}/api/images/items/${currentImage.img_url}`,
            "_blank"
        );
    }


    /*
     * =========================
     * AJOUTER UNE IMAGE
     * =========================
     */

    async function handleAddImage(e) {
        const file =
            e.target.files?.[0];

        if (!file) {
            return;
        }

        const formData =
            new FormData();

        formData.append(
            "img_url",
            file
        );

        setLoading(true);

        try {

            /*
             * IMPORTANT :
             *
             * addImage attend :
             *
             * addImage(uuid, formData)
             */
            const response =
                await addImage(
                    itemUuid,
                    formData
                );

            if (!response.ok) {
                alert(
                    response.data?.error ||
                    response.data?.msg ||
                    "Impossible d'ajouter l'image."
                );

                return;
            }

            router.refresh();

        } catch (error) {
            console.error(
                "ADD IMAGE ERROR :",
                error
            );

            alert(
                "Impossible d'ajouter l'image."
            );

        } finally {
            setLoading(false);

            /*
             * Permet de sélectionner
             * de nouveau le même fichier.
             */
            e.target.value = "";
        }
    }


    /*
     * =========================
     * MODIFIER UNE IMAGE
     * =========================
     */

    async function handleUpdateImage(e) {
        const file =
            e.target.files?.[0];

        if (
            !file ||
            !currentImage
        ) {
            return;
        }

        const formData =
            new FormData();

        formData.append(
            "img_url",
            file
        );

        setLoading(true);

        try {
            const response =
                await updateItemImage(
                    currentImage.uuid,
                    formData
                );

            if (!response.ok) {
                alert(
                    response.data?.error ||
                    response.data?.msg ||
                    "Impossible de modifier l'image."
                );

                return;
            }

            router.refresh();

        } catch (error) {
            console.error(
                "UPDATE IMAGE ERROR :",
                error
            );

            alert(
                "Impossible de modifier l'image."
            );

        } finally {
            setLoading(false);

            e.target.value = "";
        }
    }


    /*
     * =========================
     * SUPPRIMER UNE IMAGE
     * =========================
     */

    async function handleDeleteImage() {
        if (!currentImage) {
            return;
        }

        if (images.length <= 1) {
            alert(
                "Un objet doit conserver au moins une image."
            );

            return;
        }

        const confirmation =
            window.confirm(
                "Voulez-vous vraiment supprimer cette image ?"
            );

        if (!confirmation) {
            return;
        }

        setLoading(true);

        try {
            const response =
                await deleteItemImg(
                    currentImage.uuid
                );

            if (!response.ok) {
                alert(
                    response.data?.error ||
                    response.data?.msg ||
                    "Impossible de supprimer l'image."
                );

                return;
            }

            /*
             * On revient sur la première
             * image après suppression.
             */
            setCurrent(0);

            router.refresh();

        } catch (error) {
            console.error(
                "DELETE IMAGE ERROR :",
                error
            );

            alert(
                "Impossible de supprimer l'image."
            );

        } finally {
            setLoading(false);
        }   
    }


    return (
        <div className="carrouselMini">

            {images.length > 0 ? (
                <>

                    {/* =========================
                        IMAGE PRINCIPALE
                    ========================= */}

                    <div className="carrouselMini__previewContainer">

                        <img
                            src={
                                `${HOST}/api/images/items/${currentImage.img_url}`
                            }
                            className="carrouselMini--preview"
                            alt={itemName}
                            onClick={openImage}
                        />


                        {/* =========================
                            ACTIONS ADMIN
                        ========================= */}

                        {state.isConnected && (
                            <div className="carrouselMini__previewContainer__text__buttons">

                                {/* AJOUTER */}
                                <i
                                    className="fa-solid fa-plus btn-add-items"
                                    title="Ajouter une image"
                                    onClick={() =>
                                        addInputRef.current?.click()
                                    }
                                />


                                {/* MODIFIER */}
                                <i
                                    className="fa-solid fa-pen btn-modify-items"
                                    title="Remplacer cette image"
                                    onClick={() =>
                                        updateInputRef.current?.click()
                                    }
                                />


                                {/* SUPPRIMER */}
                                <i
                                    className="fa-solid fa-trash btn-delete-items"
                                    title="Supprimer cette image"
                                    onClick={
                                        handleDeleteImage
                                    }
                                />

                            </div>
                        )}


                        {/* =========================
                            FLÈCHES
                        ========================= */}

                        {images.length > 1 && (
                            <>
                                <i
                                    className="fa-solid fa-caret-left turnLeft"
                                    onClick={turnLeft}
                                />

                                <i
                                    className="fa-solid fa-caret-right turnRight"
                                    onClick={turnRight}
                                />
                            </>
                        )}

                    </div>


                    {/* =========================
                        POINTS
                    ========================= */}

                    {images.length > 1 && (
                        <div className="carrouselMini__dots">

                            {images.map(
                                (img, index) => (
                                    <div
                                        key={img.uuid}
                                        className={
                                            current === index
                                                ? "dot currentDot"
                                                : "dot"
                                        }
                                        onClick={() =>
                                            setCurrent(index)
                                        }
                                    />
                                )
                            )}

                        </div>
                    )}


                    {/* =========================
                        MINIATURES
                    ========================= */}

                    <div className="carrouselMini__miniatures">

                        {images.map(
                            (img, index) => (
                                <img
                                    key={img.uuid}
                                    src={
                                        `${HOST}/api/images/items/${img.img_url}`
                                    }
                                    alt={
                                        `${itemName} - photo ${index + 1}`
                                    }
                                    onClick={() =>
                                        setCurrent(index)
                                    }
                                />
                            )
                        )}

                    </div>

                </>
            ) : (

                /*
                 * =========================
                 * AUCUNE IMAGE
                 * =========================
                 */

                <div className="carrouselMini__empty">

                    <p>
                        Aucune image pour cet objet.
                    </p>

                    {state.isConnected && (
                        <button
                            type="button"
                            className="btn"
                            onClick={() =>
                                addInputRef.current?.click()
                            }
                        >
                            Ajouter une image
                        </button>
                    )}

                </div>
            )}


            {/* =========================
                INPUTS CACHÉS ADMIN
            ========================= */}

            {state.isConnected && (
                <>

                    {/* AJOUT */}
                    <input
                        ref={addInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        hidden
                        onChange={
                            handleAddImage
                        }
                    />


                    {/* MODIFICATION */}
                    <input
                        ref={updateInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        hidden
                        onChange={
                            handleUpdateImage
                        }
                    />

                </>
            )}


            {/* =========================
                CHARGEMENT
            ========================= */}

            {loading && (
                <p>
                    Traitement de l'image...
                </p>
            )}

        </div>
    );
}