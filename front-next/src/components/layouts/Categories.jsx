"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import horloge from "../../assets/pictures/logo/horloge.png";

import blason_1 from "../../assets/pictures/icon/blasons/blason_1.png";
import blason_2 from "../../assets/pictures/icon/blasons/blason_2.png";
import blason_3 from "../../assets/pictures/icon/blasons/blason_3.png";
import blason_4 from "../../assets/pictures/icon/blasons/blason_4.png";
import blason_5 from "../../assets/pictures/icon/blasons/blason_5.png";
import blason_6 from "../../assets/pictures/icon/blasons/blason_6.png";
import blason_7 from "../../assets/pictures/icon/blasons/blason_7.png";
import blason_8 from "../../assets/pictures/icon/blasons/blason_8.png";

import etendard_button from "../../assets/pictures/photos/blason_categories_2.png";

const categories = [
    {
        href: "/objets/mobilier",
        name: "Mobilier",
        image: blason_1
    },
    {
        href: "/objets/bibelots",
        name: "Bibelots",
        image: blason_2
    },
    {
        href: "/objets/militaria",
        name: "Militaria",
        image: blason_3
    },
    {
        href: "/objets/livres",
        name: "Livres",
        image: blason_4
    },
    {
        href: "/objets/numismatique",
        name: "Numismatiques",
        image: blason_5
    },
    {
        href: "/objets/tableaux",
        name: "Tableaux",
        image: blason_6
    },
    {
        href: "/objets/cartes-postales",
        name: "Cartes postales",
        image: blason_7
    },
    {
        href: "/objets/divers",
        name: "Divers",
        image: blason_8
    }
];

export function Categories() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    function toggleCategoriesMini() {
        setIsOpen(prev => !prev);
    }

    function isActiveCategory(href) {
        return pathname === href ||
            pathname.startsWith(`${href}/`);
    }

    return (
        <>
            <button
                type="button"
                className="categories__miniMenu"
                onClick={toggleCategoriesMini}
                aria-label={
                    isOpen
                        ? "Fermer les catégories"
                        : "Afficher les catégories"
                }
                aria-expanded={isOpen}
                aria-controls="categories-menu"
            >
                <Image
                    src={etendard_button}
                    alt=""
                    className="categories-banner"
                />
            </button>

            <div className="categories__origin">
                <div
                    id="categories-menu"
                    className={`categories${isOpen ? " open" : ""}`}
                >
                    <h2>Catégories</h2>

                    <ul>
                        {categories.map(category => (
                            <li key={category.href}>
                                <Link
                                    href={category.href}
                                    onClick={() => setIsOpen(false)}
                                    className={
                                        isActiveCategory(category.href)
                                            ? "categoryActive"
                                            : ""
                                    }
                                >
                                    <Image
                                        src={category.image}
                                        alt=""
                                    />

                                    <p>{category.name}</p>

                                    <i className="fa-solid fa-angle-right carretCategory" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <Image
                    src={horloge}
                    alt=""
                    className="horloge"
                />
            </div>
        </>
    );
}