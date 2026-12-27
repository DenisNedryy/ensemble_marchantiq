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

import etendard_button from "../../assets/pictures/photos/etendard_button.png";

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
    const [isMobileCategories, setIsMobileCategories] = useState(true);
    const pathname = usePathname();

    function toggleCategoriesMini() {
        setIsMobileCategories(prev => !prev);
    }

    function isActiveCategory(href) {
        return pathname === href || pathname.startsWith(`${href}/`);
    }

    return (
        <>
            <div
                className="categories__miniMenu"
                onClick={toggleCategoriesMini}
            >
                <Image
                    src={etendard_button}
                    alt="Afficher les catégories"
                />

                <p>C</p>
            </div>

            <div className="categories__origin">
                <div
                    className={`categories${
                        !isMobileCategories
                            ? " open"
                            : ""
                    }`}
                >
                    <h2>Categories</h2>

                    <ul>
                        {categories.map(category => (
                            <Link
                                key={category.href}
                                href={category.href}
                                onClick={toggleCategoriesMini}
                                className={
                                    isActiveCategory(category.href)
                                        ? "categoryActive"
                                        : ""
                                }
                            >
                                <li>
                                    <Image
                                        src={category.image}
                                        alt=""
                                    />

                                    <p>
                                        {category.name}
                                    </p>
                                    <i className="fa-solid fa-angle-right carretCategory"/>
                                </li>
                            </Link>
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