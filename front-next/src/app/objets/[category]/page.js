import Link from "next/link";

import {
    notFound
} from "next/navigation";

import {
    getItemsByCategory
} from "../../../services/items.js";

import {
    URL_TO_CATEGORY,
    CATEGORY_TITLES
} from "../../../utils/categories.js";

import {
    ItemCardImage
} from "../../../components/commons/ItemCardImage.jsx";


export async function generateMetadata({
    params,
    searchParams
}) {
    const {
        category
    } = await params;

    const query =
        await searchParams;

    const dbCategory =
        URL_TO_CATEGORY[category];


    /*
     * =========================
     * CATÉGORIE INVALIDE
     * =========================
     */

    if (!dbCategory) {
        return {
            title:
                "Catégorie introuvable | Marchantiq",

            robots: {
                index: false,
                follow: false
            }
        };
    }


    const title =
        CATEGORY_TITLES[dbCategory];


    const currentPage =
        Math.max(
            1,
            Number(query?.page) || 1
        );


    const SITE_URL = (
        process.env.SITE_URL ||
        "http://127.0.0.1:3000"
    ).replace(/\/$/, "");


    /*
     * =========================
     * CANONICAL
     * =========================
     */

    const canonical =
        currentPage > 1
            ? `${SITE_URL}/objets/${category}?page=${currentPage}`
            : `${SITE_URL}/objets/${category}`;


    /*
     * =========================
     * METADATA
     * =========================
     */

    const metadataTitle =
        currentPage > 1
            ? `${title} anciens - Page ${currentPage} | Marchantiq`
            : `${title} anciens et objets de collection | Marchantiq`;


    const description =
        `Découvrez notre sélection de ${title.toLowerCase()} anciens et objets de collection proposés sur Marchantiq.`;


    return {
        title:
            metadataTitle,

        description,

        alternates: {
            canonical
        },

        openGraph: {
            title:
                metadataTitle,

            description,

            url:
                canonical,

            type:
                "website",

            siteName:
                "Marchantiq",

            locale:
                "fr_FR"
        },

        robots: {
            index: true,
            follow: true
        }
    };
}



export default async function ObjectsCategoryPage({
    params,
    searchParams
}) {

    const {
        category
    } = await params;


    const query =
        await searchParams;


    const dbCategory =
        URL_TO_CATEGORY[category];


    /*
     * =========================
     * VÉRIFICATION CATÉGORIE
     * =========================
     */

    if (!dbCategory) {
        notFound();
    }


    /*
     * =========================
     * RÉCUPÉRATION OBJETS
     * =========================
     */

    const response =
        await getItemsByCategory(
            dbCategory
        );


    const items =
        response?.items || [];


    /*
     * =========================
     * PAGINATION
     * =========================
     */

    const currentPage =
        Math.max(
            1,
            Number(query?.page) || 1
        );


    const itemsPerPage =
        6;


    const totalPages =
        Math.ceil(
            items.length /
            itemsPerPage
        );


    const start =
        (currentPage - 1) *
        itemsPerPage;


    const displayedItems =
        items.slice(
            start,
            start + itemsPerPage
        );


    /*
     * =========================
     * VARIABLES
     * =========================
     */

    const categoryTitle =
        CATEGORY_TITLES[dbCategory];


    const HOST =
        process.env.NEXT_PUBLIC_API_HOST;


    const SITE_URL = (
        process.env.SITE_URL ||
        "http://127.0.0.1:3000"
    ).replace(/\/$/, "");


    /*
     * =========================
     * JSON-LD BREADCRUMB
     * =========================
     */

    const breadcrumbJsonLd = {

        "@context":
            "https://schema.org",

        "@type":
            "BreadcrumbList",

        itemListElement: [

            {
                "@type":
                    "ListItem",

                position:
                    1,

                name:
                    "Accueil",

                item:
                    SITE_URL
            },

            {
                "@type":
                    "ListItem",

                position:
                    2,

                name:
                    categoryTitle,

                item:
                    `${SITE_URL}/objets/${category}`
            }

        ]
    };


    return (
        <>

            {/* =========================
                JSON-LD
            ========================= */}

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html:
                        JSON.stringify(
                            breadcrumbJsonLd
                        ).replace(
                            /</g,
                            "\\u003c"
                        )
                }}
            />


            <div className="items">

                <div className="box">


                    {/* =========================
                        FIL D'ARIANE
                    ========================= */}

                    <nav
                        className="breadcrumb"
                        aria-label="Fil d'Ariane"
                    >

                        <Link href="/">
                            Accueil
                        </Link>

                        <span>
                            ›
                        </span>

                        <span>
                            {categoryTitle}
                        </span>

                    </nav>


                    {/* =========================
                        TITRE
                    ========================= */}

                    <h1>
                        {categoryTitle}
                    </h1>


                    {/* =========================
                        OBJETS
                    ========================= */}

                    {displayedItems.length > 0 ? (

                        <>

                            <div className="items__container">

                                {displayedItems.map(
                                    (
                                        item,
                                        index
                                    ) => {

                                        /*
                                         * Première image
                                         */
                                        const firstImage =
                                            item.images?.[0] ||
                                            item.img_url?.[0];


                                        /*
                                         * URL fiche objet
                                         */
                                        const href =
                                            item.slug
                                                ? `/objets/${category}/${item.slug}`
                                                : null;


                                        /*
                                         * URL image
                                         */
                                        const imageSrc =
                                            firstImage?.img_url
                                                ? `${HOST}/api/images/items/${firstImage.img_url}`
                                                : null;


                                        return (

                                            <article
                                                key={
                                                    item.uuid
                                                }
                                                className="items__container__item item-fade-in"
                                                style={{
                                                    animationDelay:
                                                        `${index * 100}ms`
                                                }}
                                            >


                                                {/* =========================
                                                    NOUVEAU
                                                ========================= */}

                                                {(
                                                    item.isNew === 1 ||
                                                    item.isNew === true
                                                ) && (

                                                    <div className="items__container__item--banner">
                                                        Nouveau
                                                    </div>

                                                )}


                                                {/* =========================
                                                    IMAGE
                                                ========================= */}

                                                {imageSrc ? (

                                                    href ? (

                                                        <Link
                                                            href={
                                                                href
                                                            }
                                                            className="items__container__item__imageLink"
                                                            aria-label={
                                                                `Voir ${item.name}`
                                                            }
                                                        >

                                                            <ItemCardImage
                                                                src={
                                                                    imageSrc
                                                                }
                                                                alt={
                                                                    item.name
                                                                }
                                                            />

                                                        </Link>

                                                    ) : (

                                                        <ItemCardImage
                                                            src={
                                                                imageSrc
                                                            }
                                                            alt={
                                                                item.name
                                                            }
                                                        />

                                                    )

                                                ) : (

                                                    href ? (

                                                        <Link
                                                            href={
                                                                href
                                                            }
                                                            className="items__container__item__imageLink"
                                                            aria-label={
                                                                `Voir ${item.name}`
                                                            }
                                                        >

                                                            <div className="itemNoImage">
                                                                Aucune image
                                                            </div>

                                                        </Link>

                                                    ) : (

                                                        <div className="itemNoImage">
                                                            Aucune image
                                                        </div>

                                                    )

                                                )}


                                                {/* =========================
                                                    INFORMATIONS
                                                ========================= */}

                                                <div className="items__container__item__text">


                                                    <p className="items__container__item__text--name">

                                                        {item.name}

                                                    </p>


                                                    {(
                                                        item.price !== null &&
                                                        item.price !== undefined
                                                    ) && (

                                                        <p className="items__container__item__text--price">

                                                            {Number(
                                                                item.price
                                                            ).toFixed(
                                                                2
                                                            )}

                                                            <span className="symbol-euro">
                                                                €
                                                            </span>

                                                        </p>

                                                    )}


                                                </div>


                                            </article>

                                        );
                                    }
                                )}

                            </div>


                            {/* =========================
                                PAGINATION
                            ========================= */}

                            {totalPages > 1 && (

                                <div className="pagination">


                                    {/* PRÉCÉDENT */}

                                    {currentPage > 1 && (

                                        <Link
                                            href={
                                                currentPage === 2
                                                    ? `/objets/${category}`
                                                    : `/objets/${category}?page=${currentPage - 1}`
                                            }
                                            aria-label="Page précédente"
                                        >
                                            ‹
                                        </Link>

                                    )}


                                    {/* NUMÉROS */}

                                    {Array.from(
                                        {
                                            length:
                                                totalPages
                                        },
                                        (
                                            _,
                                            index
                                        ) =>
                                            index + 1
                                    ).map(
                                        number => (

                                            <Link
                                                key={
                                                    number
                                                }
                                                href={
                                                    number === 1
                                                        ? `/objets/${category}`
                                                        : `/objets/${category}?page=${number}`
                                                }
                                                className={
                                                    number === currentPage
                                                        ? "active"
                                                        : ""
                                                }
                                                aria-current={
                                                    number === currentPage
                                                        ? "page"
                                                        : undefined
                                                }
                                            >

                                                {number}

                                            </Link>

                                        )
                                    )}


                                    {/* SUIVANT */}

                                    {currentPage < totalPages && (

                                        <Link
                                            href={
                                                `/objets/${category}?page=${currentPage + 1}`
                                            }
                                            aria-label="Page suivante"
                                        >
                                            ›
                                        </Link>

                                    )}


                                </div>

                            )}

                        </>

                    ) : (

                        <p className="itemsEmpty">

                            Aucun objet dans cette catégorie pour le moment.

                        </p>

                    )}


                </div>

            </div>

        </>
    );
}