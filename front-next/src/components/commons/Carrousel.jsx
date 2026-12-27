"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Tilt from "react-parallax-tilt";

import { useWindowSize } from "../../hooks/useWindowSize.js";

const HOST = process.env.NEXT_PUBLIC_API_HOST;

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


/*
|--------------------------------------------------------------------------
| Image du carrousel
|--------------------------------------------------------------------------
|
| L'image reste invisible tant qu'elle n'est pas complètement chargée.
|
| On vérifie aussi img.complete pour gérer le cas où l'image est déjà
| présente dans le cache du navigateur.
|
*/

function CarrouselImage({ src, alt }) {
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState(false);

    const imageRef = useRef(null);


    useEffect(() => {
        setLoaded(false);
        setError(false);

        const img = imageRef.current;

        if (
            img &&
            img.complete &&
            img.naturalWidth > 0
        ) {
            setLoaded(true);
        }

    }, [src]);


    function handleLoad() {
        setLoaded(true);
        setError(false);
    }


    function handleError() {
        console.error(
            "Erreur lors du chargement de l'image :",
            src
        );

        setLoaded(false);
        setError(true);
    }


    return (
        <Tilt>

            <div className="carrousel__imageWrapper">

                {!loaded && !error && (
                    <div className="carrousel__imageLoader">

                        <i className="fa-solid fa-spinner fa-spin"></i>

                    </div>
                )}


                {error && (
                    <div className="carrousel__imageError">

                        Image indisponible

                    </div>
                )}


                <img
                    ref={imageRef}
                    src={src}
                    alt={alt || ""}
                    onLoad={handleLoad}
                    onError={handleError}
                    className={
                        loaded
                            ? "carrousel__image carrousel__image--loaded"
                            : "carrousel__image carrousel__image--loading"
                    }
                />

            </div>

        </Tilt>
    );
}


/*
|--------------------------------------------------------------------------
| Carrousel
|--------------------------------------------------------------------------
*/

export function Carrousel({ items = [] }) {

    const [cpt, setCpt] = useState(0);
    const [ficheWidth, setFicheWidth] = useState(217);
    const [nbItemsDisplayed, setNbItemsDisplayed] = useState(1);

    const itemsRef = useRef(null);
    const containerRef = useRef(null);

    const { width } = useWindowSize();


    /*
    |--------------------------------------------------------------------------
    | Calcul de la largeur des fiches
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        if (
            !itemsRef.current ||
            items.length === 0
        ) {
            return;
        }


        const slide =
            itemsRef.current.querySelector(
                ".carrousel__slides__slide"
            );


        if (!slide) {
            return;
        }


        const styles =
            window.getComputedStyle(
                itemsRef.current
            );


        const gap =
            parseFloat(styles.gap) || 0;


        const slideWidth =
            slide.getBoundingClientRect().width;


        setFicheWidth(
            slideWidth + gap
        );


        if (width < 422) {

            setNbItemsDisplayed(1);

        } else if (width < 800) {

            setNbItemsDisplayed(2);

        } else {

            setNbItemsDisplayed(3);

        }


        setCpt(0);

    }, [
        width,
        items.length
    ]);


    /*
    |--------------------------------------------------------------------------
    | Déplacement du carrousel
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        if (!itemsRef.current) {
            return;
        }


        itemsRef.current.style.transitionDuration =
            "1s";


        itemsRef.current.style.transform =
            `translateX(-${ficheWidth * cpt}px)`;

    }, [
        cpt,
        ficheWidth
    ]);


    /*
    |--------------------------------------------------------------------------
    | Nombre maximal de déplacements
    |--------------------------------------------------------------------------
    */

    const maxCpt = Math.max(
        0,
        items.length - nbItemsDisplayed
    );


    /*
    |--------------------------------------------------------------------------
    | Navigation gauche
    |--------------------------------------------------------------------------
    */

    function turnLeft() {

        setCpt(prev =>
            prev > 0
                ? prev - 1
                : 0
        );
    }


    /*
    |--------------------------------------------------------------------------
    | Navigation droite
    |--------------------------------------------------------------------------
    */

    function turnRight() {

        setCpt(prev =>
            prev < maxCpt
                ? prev + 1
                : prev
        );
    }


    /*
    |--------------------------------------------------------------------------
    | Render
    |--------------------------------------------------------------------------
    */

    return (

        <div
            className="carrousel"
            ref={containerRef}
        >

            <div
                className="carrousel__slides"
                ref={itemsRef}
            >

                {items.map(item => {

                    const categoryUrl =
                        categoryUrlMap[item.category];


                    const firstImage =
                        item.img_url?.[0] ||
                        item.images?.[0];


                    const href =
                        categoryUrl && item.slug
                            ? `/objets/${categoryUrl}/${item.slug}`
                            : categoryUrl
                                ? `/objets/${categoryUrl}`
                                : "/";


                    const imageUrl =
                        firstImage?.img_url
                            ? `${HOST}/api/images/items/${firstImage.img_url}`
                            : null;


                    return (

                        <Link
                            key={item.uuid}
                            href={href}
                            className="carrousel__slides__slide"
                        >

                            {imageUrl && (
                                <CarrouselImage
                                    src={imageUrl}
                                    alt={item.name}
                                />
                            )}


                            <p className="carrousel__slides__slide--name">

                                {item.name}

                            </p>


                            <p className="carrousel__slides__slide--price">

                                {Number(item.price).toFixed(2)}

                                <span className="symbol-euro">
                                    €
                                </span>

                            </p>

                        </Link>
                    );
                })}

            </div>


            <i
                className="fa-solid fa-angles-left newsTurnLeft"
                onClick={turnLeft}
            />


            <i
                className="fa-solid fa-angles-right newsTurnRight"
                onClick={turnRight}
            />

        </div>
    );
}