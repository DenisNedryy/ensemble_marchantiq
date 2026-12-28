"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import empire from "../../assets/pictures/icon/blasons/empire.png";
import fr from "../../assets/pictures/icon/blasons/fr.png";
import drapeau from "../../assets/pictures/icon/blasons/drapeau.png";
import fioriture_1 from "../../assets/pictures/decoration/fioriture.png";

import flag_left from "../../assets/pictures/icon/flags/flag_left.png";
import flag_right from "../../assets/pictures/icon/flags/flag_right.png";

import menu from "../../assets/pictures/menu_mobile_icons/menu.png";
import deco from "../../assets/pictures/menu_mobile_icons/deco.png";
import recherche from "../../assets/pictures/menu_mobile_icons/recherche.png";

import { SearchBarHeader } from "../forms/SearchBarHeader.jsx";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { isUserConnected, disconnect } from "../../services/users.js";

const pages = [
    { href: "/", name: "Accueil", width: "90px" },
    { href: "/presentation", name: "Présentation", width: "108px" },
    { href: "/news", name: "les carnets du collectionneur", width: "254px" },
    { href: "/contact", name: "Contact", width: "85px" },
    { href: "/auth", name: "Auth", width: "80px" }
];

const adminPage = {
    href: "/admin/addItems",
    name: "Ajouter un objet",
    width: "136px"
};

export function Header() {
    const [searchBarContent, setSearchBarContent] = useState("");
    const [searchBarMenuState, setSearchBarMenuState] = useState(false);
    const [isMobileMenu, setIsMobileMenu] = useState(true);

    // Menu fixe
    const [isMenuFixed, setIsMenuFixed] = useState(false);
    const [menuHeight, setMenuHeight] = useState(0);

    const searchBarMenuRef = useRef(null);
    const menuRef = useRef(null);
    const menuSentinelRef = useRef(null);

    const { state, dispatch } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    const visiblePages = state.isConnected
        ? [...pages, adminPage]
        : pages;

    useEffect(() => {
        let cancelled = false;

        async function checkAuthStatus() {
            const response = await isUserConnected();

            if (cancelled) return;

            if (response.ok && response.data?.isUser) {
                dispatch({ type: "SET_USER" });
            } else {
                dispatch({ type: "LOGOUT" });
            }
        }

        checkAuthStatus();

        return () => {
            cancelled = true;
        };
    }, [dispatch]);

    useEffect(() => {
        if (!searchBarContent) return;

        router.push(
            `/recherche?q=${encodeURIComponent(searchBarContent)}`
        );
    }, [searchBarContent, router]);

    // Fixe le menu lorsqu'il atteint le haut de la fenêtre.
    useEffect(() => {
        function updateMenuPosition() {
            if (!menuSentinelRef.current || !menuRef.current) {
                return;
            }

            const sentinelRect =
                menuSentinelRef.current.getBoundingClientRect();

            setIsMenuFixed(sentinelRect.top <= 0);
            setMenuHeight(menuRef.current.offsetHeight);
        }

        updateMenuPosition();

        window.addEventListener("scroll", updateMenuPosition, {
            passive: true
        });
        window.addEventListener("resize", updateMenuPosition);

        return () => {
            window.removeEventListener("scroll", updateMenuPosition);
            window.removeEventListener("resize", updateMenuPosition);
        };
    }, []);

    async function handleDisconnect() {
        await disconnect();

        dispatch({ type: "LOGOUT" });
        setIsMobileMenu(true);

        router.push("/");
        router.refresh();
    }

    function displaySearchBarMenu() {
        if (!searchBarMenuRef.current) return;

        searchBarMenuRef.current.style.animationName =
            searchBarMenuState
                ? "remonteAuCiel"
                : "descendDuCiel";

        setSearchBarMenuState(prev => !prev);
    }

    function togglePageMini() {
        setIsMobileMenu(prev => !prev);
    }

    function closePageMini() {
        setIsMobileMenu(true);
    }

    function activeClass(href) {
        if (href === "/") {
            return pathname === "/" ? "categoryActive" : "";
        }

        return (
            pathname === href ||
            pathname.startsWith(`${href}/`)
        ) ? "categoryActive" : "";
    }

    return (
        <header>
            {/* LOGO */}
            <div className="header__logo">
                <div className="header__logo__content">
                    <Image src={fr} alt="Drapeau français" />
                    <Image src={empire} alt="Empire" />

                    <div>
                        <h1>
                            <span className="inital-red">M</span>
                            <span className="main-title">archantiq</span>
                        </h1>

                        <p>Achat - Vente - Estimation</p>

                        <Image
                            className="fioriture1"
                            src={fioriture_1}
                            alt=""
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

            {/* REPÈRE DU MENU FIXE */}
            <div
                ref={menuSentinelRef}
                className="header__menuSentinel"
            />

            {/* Conserve la hauteur du menu lorsqu'il devient fixe. */}
            {isMenuFixed && (
                <div
                    className="header__menuPlaceholder"
                    style={{ height: `${menuHeight}px` }}
                />
            )}

            {/* NAVIGATION */}
            <div
                ref={menuRef}
                className={`header__menu${isMenuFixed ? " header__menu--fixed" : ""}`}
            >
                {/* MENU MOBILE */}
                <div className="header__menu__pagesMini">
                    <button
                        type="button"
                        className="header__iconButton"
                        onClick={togglePageMini}
                        aria-expanded={!isMobileMenu}
                        aria-controls="header-mobile-menu"
                        aria-label={
                            isMobileMenu
                                ? "Ouvrir le menu"
                                : "Fermer le menu"
                        }
                    >
                        <Image src={menu} alt="" loading="eager" />
                    </button>

                    <div
                        id="header-mobile-menu"
                        className={`header__menu__pagesMini__menu${!isMobileMenu ? " open" : ""}`}
                        aria-hidden={isMobileMenu}
                    >
                        <ul>
                            {visiblePages.map(page => (
                                <li key={page.href}>
                                    <Link
                                        href={page.href}
                                        onClick={closePageMini}
                                        tabIndex={isMobileMenu ? -1 : undefined}
                                    >
                                        <span>{page.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <div className="border" />
                    </div>
                </div>

                {/* MENU DESKTOP */}
                <div className="header__menu__pages">
                    <ul>
                        {visiblePages.map(page => (
                            <li
                                key={page.href}
                                data-text={page.name}
                                style={{ width: page.width }}
                                className={activeClass(page.href)}
                            >
                                <Link href={page.href}>
                                    <span>{page.name}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* DÉCONNEXION : visible uniquement si connecté. */}
                    {state.isConnected && (
                        <button
                            type="button"
                            className="header__iconButton disconnectAuth"
                            onClick={handleDisconnect}
                            aria-label="Se déconnecter"
                        >
                            <Image src={deco} alt="" loading="eager" />
                        </button>
                    )}

                    {/* RECHERCHE */}
                    <button
                        type="button"
                        className="header__iconButton"
                        onClick={displaySearchBarMenu}
                        aria-label="Rechercher"
                        aria-expanded={searchBarMenuState}
                        aria-controls="header-search-bar"
                    >
                        <Image src={recherche} alt="" loading="eager" />
                    </button>
                </div>
            </div>

            {/* BARRE DE RECHERCHE */}
            <div
                id="header-search-bar"
                className="header__searchBar"
                ref={searchBarMenuRef}
            >
                <Image src={flag_left} alt="drapeau_1" loading="eager" className="header__searchBar__flag flag1" />
                <SearchBarHeader
                    onUpdate={setSearchBarContent}
                    closeSearchBarMenu={displaySearchBarMenu}
                />
                <Image src={flag_right} alt="drapeau_2" loading="eager" className="header__searchBar__flag flag2" />
            </div>
        </header>
    );
}
