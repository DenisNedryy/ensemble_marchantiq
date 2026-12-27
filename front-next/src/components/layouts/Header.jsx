"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import empire from "../../assets/pictures/icon/blasons/empire.png";
import fr from "../../assets/pictures/icon/blasons/fr.png";
import drapeau from "../../assets/pictures/icon/blasons/drapeau.png";
import fioriture_1 from "../../assets/pictures/decoration/fioriture.png";

import { SearchBarHeader } from "../forms/SearchBarHeader.jsx";
import { useAuth } from "../../contexts/AuthContext.jsx";

import {
    isUserConnected,
    disconnect
} from "../../services/users.js";


export function Header() {

    const [searchBarContent, setSearchBarContent] = useState("");
    const [searchBarMenuState, setSearchBarMenuState] = useState(false);
    const [isMobileMenu, setIsMobileMenu] = useState(true);

    // MENU FIXE
    const [isMenuFixed, setIsMenuFixed] = useState(false);
    const [menuHeight, setMenuHeight] = useState(0);

    const searchBarMenuRef = useRef(null);

    // MENU FIXE
    const menuRef = useRef(null);
    const menuSentinelRef = useRef(null);

    const { state, dispatch } = useAuth();

    const router = useRouter();
    const pathname = usePathname();


    useEffect(() => {
        checkAuthStatus();
    }, []);


    useEffect(() => {
        if (!searchBarContent) return;

        router.push(
            `/recherche?q=${encodeURIComponent(searchBarContent)}`
        );

    }, [searchBarContent, router]);


    /*
     * Rend le menu fixe lorsqu'il atteint
     * le haut de la fenêtre.
     */
    useEffect(() => {

        function updateMenuPosition() {

            if (
                !menuSentinelRef.current ||
                !menuRef.current
            ) {
                return;
            }

            const sentinelRect =
                menuSentinelRef.current.getBoundingClientRect();

            const shouldBeFixed =
                sentinelRect.top <= 0;

            setIsMenuFixed(shouldBeFixed);

            setMenuHeight(
                menuRef.current.offsetHeight
            );
        }


        updateMenuPosition();


        window.addEventListener(
            "scroll",
            updateMenuPosition,
            {
                passive: true
            }
        );

        window.addEventListener(
            "resize",
            updateMenuPosition
        );


        return () => {

            window.removeEventListener(
                "scroll",
                updateMenuPosition
            );

            window.removeEventListener(
                "resize",
                updateMenuPosition
            );
        };

    }, []);


    async function checkAuthStatus() {

        const response = await isUserConnected();

        if (
            response.ok &&
            response.data?.isUser
        ) {

            dispatch({
                type: "SET_USER"
            });

        } else {

            dispatch({
                type: "LOGOUT"
            });
        }
    }


    async function handleDisconnect() {

        await disconnect();

        dispatch({
            type: "LOGOUT"
        });

        router.push("/");
        router.refresh();
    }


    function displaySearchBarMenu() {

        if (!searchBarMenuRef.current) return;

        searchBarMenuRef.current.style.animationName =
            searchBarMenuState
                ? "remonteAuCiel"
                : "descendDuCiel";

        setSearchBarMenuState(
            prev => !prev
        );
    }


    function togglePageMini() {

        setIsMobileMenu(
            prev => !prev
        );
    }


    function activeClass(href) {

        if (href === "/") {

            return pathname === "/"
                ? "categoryActive"
                : "";
        }

        return (
            pathname === href ||
            pathname.startsWith(`${href}/`)
        )
            ? "categoryActive"
            : "";
    }


    return (

        <header>

            {/* LOGO */}
            <div className="header__logo">

                <div className="header__logo__content">

                    <Image
                        src={fr}
                        alt="Drapeau français"
                    />

                    <Image
                        src={empire}
                        alt="Empire"
                    />

                    <div>

                        <h1>

                            <span className="inital-red">
                                M
                            </span>

                            <span className="main-title">
                                archantiq
                            </span>

                        </h1>

                        <p>
                            Achat - Vente - Estimation
                        </p>

                        <Image
                            className="fioriture1"
                            src={fioriture_1}
                            alt="fioriture"
                        />

                    </div>

                    <Image
                        src={drapeau}
                        className="drapeau"
                        alt="Drapeau"
                        loading="eager"
                    />

                </div>

            </div>


            {/*
                POINT DE REPÈRE

                Quand ce div atteint le haut de l'écran,
                le menu devient fixed.
            */}
            <div
                ref={menuSentinelRef}
                className="header__menuSentinel"
            />


            {/*
                PLACEHOLDER

                Quand le menu devient fixed il sort
                du flux HTML.

                On garde donc un espace de la même
                hauteur pour éviter que la page saute.
            */}
            {isMenuFixed && (

                <div
                    className="header__menuPlaceholder"
                    style={{
                        height: `${menuHeight}px`
                    }}
                />

            )}


            {/* NAVIGATION */}
            <div
                ref={menuRef}
                className={
                    `header__menu${
                        isMenuFixed
                            ? " header__menu--fixed"
                            : ""
                    }`
                }
            >


                {/* MENU MOBILE */}
                <div className="header__menu__pagesMini">

                    {isMobileMenu ? (

                        <i
                            className="fa-solid fa-bars"
                            onClick={togglePageMini}
                        />

                    ) : (

                        <i
                            className="fa-solid fa-xmark"
                            onClick={togglePageMini}
                        />

                    )}


                    <div
                        className={
                            `header__menu__pagesMini__menu${
                                !isMobileMenu
                                    ? " open"
                                    : ""
                            }`
                        }
                    >

                        <ul>

                            <Link
                                href="/"
                                onClick={togglePageMini}
                            >
                                <li>
                                    <span>
                                        Accueil
                                    </span>
                                </li>
                            </Link>


                            <Link
                                href="/presentation"
                                onClick={togglePageMini}
                            >
                                <li>
                                    <span>
                                        Présentation
                                    </span>
                                </li>
                            </Link>


                            <Link
                                href="/news"
                                onClick={togglePageMini}
                            >
                                <li>
                                    <span>
                                        Le coin des collectionneurs
                                    </span>
                                </li>
                            </Link>


                            <Link
                                href="/contact"
                                onClick={togglePageMini}
                            >
                                <li>
                                    <span>
                                        Contact
                                    </span>
                                </li>
                            </Link>


                            <Link
                                href="/auth"
                                onClick={togglePageMini}
                            >
                                <li>
                                    <span>
                                        Auth
                                    </span>
                                </li>
                            </Link>


                            {state.isConnected && (

                                <Link
                                    href="/admin/addItems"
                                    onClick={togglePageMini}
                                >
                                    <li>
                                        <span>
                                            Ajouter un objet
                                        </span>
                                    </li>
                                </Link>

                            )}


                            {state.isConnected && (

                                <i
                                    className="fa-solid fa-right-from-bracket disconnectAuth"
                                    onClick={handleDisconnect}
                                />

                            )}

                        </ul>

                        <div className="border" />

                    </div>

                </div>


                {/* MENU DESKTOP */}
                <div className="header__menu__pages">

                    <ul>

                        <Link href="/">

                            <li
                                data-text="Accueil"
                                style={{
                                    width: "90px"
                                }}
                                className={
                                    activeClass("/")
                                }
                            >

                                <span>
                                    Accueil
                                </span>

                            </li>

                        </Link>


                        <Link href="/presentation">

                            <li
                                data-text="Présentation"
                                style={{
                                    width: "108px"
                                }}
                                className={
                                    activeClass(
                                        "/presentation"
                                    )
                                }
                            >

                                <span>
                                    Présentation
                                </span>

                            </li>

                        </Link>


                        <Link href="/news">

                            <li
                                data-text="Le coin des collectionneurs"
                                style={{
                                    width: "224px"
                                }}
                                className={
                                    activeClass(
                                        "/news"
                                    )
                                }
                            >

                                <span>
                                    Le coin des collectionneurs
                                </span>

                            </li>

                        </Link>


                        <Link href="/contact">

                            <li
                                data-text="Contact"
                                style={{
                                    width: "85px"
                                }}
                                className={
                                    activeClass(
                                        "/contact"
                                    )
                                }
                            >

                                <span>
                                    Contact
                                </span>

                            </li>

                        </Link>


                        <Link href="/auth">

                            <li
                                data-text="Auth"
                                style={{
                                    width: "80px"
                                }}
                                className={
                                    activeClass(
                                        "/auth"
                                    )
                                }
                            >

                                <span>
                                    Auth
                                </span>

                            </li>

                        </Link>


                        {state.isConnected && (

                            <Link href="/admin/addItems">

                                <li
                                    data-text="Ajouter un objet"
                                    style={{
                                        width: "136px"
                                    }}
                                    className={
                                        activeClass(
                                            "/admin/addItems"
                                        )
                                    }
                                >

                                    <span>
                                        Ajouter un objet
                                    </span>

                                </li>

                            </Link>

                        )}


                        {state.isConnected && (

                            <i
                                className="fa-solid fa-right-from-bracket disconnectAuth"
                                onClick={handleDisconnect}
                            />

                        )}

                    </ul>


                    {/* LOUPE */}
                    <button
                        type="button"
                        className="header__searchButton"
                        onClick={displaySearchBarMenu}
                        aria-label="Rechercher"
                    >

                        <svg
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >

                            <path
                                d="
                                    M11 4
                                    a7 7 0 1 0 4.9 12
                                    l4.55 4.55
                                    1.4-1.4
                                    -4.55-4.55
                                    A7 7 0 0 0 11 4
                                    Z

                                    M11 6
                                    a5 5 0 1 1 0 10
                                    a5 5 0 0 1 0-10
                                    Z
                                "
                            />

                        </svg>

                    </button>

                </div>

            </div>


            {/* BARRE DE RECHERCHE */}
            <div
                className="header__searchBar"
                ref={searchBarMenuRef}
            >

                <SearchBarHeader
                    onUpdate={
                        setSearchBarContent
                    }
                    closeSearchBarMenu={
                        displaySearchBarMenu
                    }
                />

            </div>

        </header>
    );
}