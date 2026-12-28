"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

export function ImageLightbox({ src, alt }) {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    return (
        <>
            <img
                src={src}
                alt={alt}
                className="imageLightbox__thumbnail"
                onClick={() => setIsOpen(true)}
            />

            {isOpen && createPortal(
                <div
                    className="imageLightbox__overlay"
                    onClick={() => setIsOpen(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={alt}
                >
                    <button
                        type="button"
                        className="imageLightbox__close"
                        onClick={() => setIsOpen(false)}
                        aria-label="Fermer"
                    >
                        ×
                    </button>

                    <img
                        src={src}
                        alt={alt}
                        className="imageLightbox__image"
                        onClick={(event) => event.stopPropagation()}
                    />
                </div>,
                document.body
            )}
        </>
    );
}