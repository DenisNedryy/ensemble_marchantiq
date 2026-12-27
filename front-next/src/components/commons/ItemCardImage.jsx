"use client";

import {
    useEffect,
    useRef, 
    useState
} from "react";

export function ItemCardImage({
    src,
    alt
}) {
    const [status, setStatus] =
        useState("loading");

    const imageRef =
        useRef(null);


    useEffect(() => {
        setStatus("loading");

        const image =
            imageRef.current;

        /*
         * Si l'image est déjà
         * chargée dans le cache.
         */
        if (
            image?.complete &&
            image.naturalWidth > 0
        ) {
            setStatus("loaded");
        }

    }, [src]);


    return (
        <div className="itemCardImage">

            {/* LOADER */}

            {status === "loading" && (
                <div className="itemCardImage__loader">

                    <i
                        className="fa-solid fa-spinner fa-spin"
                        aria-hidden="true"
                    />

                </div>
            )}


            {/* ERREUR */}

            {status === "error" && (
                <div className="itemCardImage__error">
                    Image indisponible
                </div>
            )}


            {/* IMAGE */}

            <img
                ref={imageRef}
                src={src}
                alt={alt}
                className={
                    status === "loaded"
                        ? "itemCardImage__img itemCardImage__img--loaded"
                        : "itemCardImage__img"
                }
                onLoad={() =>
                    setStatus("loaded")
                }
                onError={() =>
                    setStatus("error")
                }
            />

        </div>
    );
}