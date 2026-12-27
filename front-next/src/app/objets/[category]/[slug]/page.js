import Link from "next/link";

import {
    notFound,
    permanentRedirect
} from "next/navigation";

import {
    getItemBySlug
} from "../../../../services/items.js";

import {
    CATEGORY_TO_URL,
    URL_TO_CATEGORY,
    CATEGORY_TITLES
} from "../../../../utils/categories.js";

import {
    ItemGallery
} from "../../../../components/commons/ItemGallery.jsx";

import {
    AdminItemActions
} from "../../../../components/admin/addItems/AdminItemActions.jsx";


function formatDimension(value) {
    if (!value) return null;

    const cleanValue = String(value).trim();

    if (!cleanValue) return null;

    const lowerValue =
        cleanValue.toLowerCase();

    if (
        lowerValue.includes("cm") ||
        lowerValue.includes("mm") ||
        lowerValue.endsWith(" m")
    ) {
        return cleanValue;
    }

    return `${cleanValue} cm`;
}


function cleanDescription(item) {
    if (item.description) {
        return item.description
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 160);
    }

    const categoryTitle =
        CATEGORY_TITLES[item.category] ||
        "objet ancien";

    return `${item.name}, ${categoryTitle.toLowerCase()} proposé sur Marchantiq.`;
}


function getImages(item) {
    if (
        Array.isArray(item.img_url) &&
        item.img_url.length > 0
    ) {
        return item.img_url;
    }

    if (
        Array.isArray(item.images) &&
        item.images.length > 0
    ) {
        return item.images;
    }

    return [];
}


function getAbsoluteImages(item) {
    const HOST =
        process.env.NEXT_PUBLIC_API_HOST;

    return getImages(item)
        .filter(image => image?.img_url)
        .map(
            image =>
                `${HOST}/api/images/items/${image.img_url}`
        );
}


export async function generateMetadata({
    params
}) {
    const {
        slug
    } = await params;

    const response =
        await getItemBySlug(slug);

    const item =
        response?.item;

    if (!item) {
        return {
            title:
                "Objet introuvable | Marchantiq",

            description:
                "Cet objet n'est plus disponible sur Marchantiq.",

            robots: {
                index: false,
                follow: false
            }
        };
    }

    const categoryUrl =
        CATEGORY_TO_URL[item.category];

    if (!categoryUrl) {
        return {
            title:
                `${item.name} | Marchantiq`,

            robots: {
                index: false,
                follow: false
            }
        };
    }

    const SITE_URL = (
        process.env.SITE_URL ||
        "http://127.0.0.1:3000"
    ).replace(/\/$/, "");

    const canonical =
        `${SITE_URL}/objets/${categoryUrl}/${item.slug}`;

    const description =
        cleanDescription(item);

    const images =
        getAbsoluteImages(item);

    return {
        title:
            `${item.name} | Marchantiq`,

        description,

        alternates: {
            canonical
        },

        openGraph: {
            title:
                `${item.name} | Marchantiq`,

            description,

            url:
                canonical,

            type:
                "website",

            siteName:
                "Marchantiq",

            locale:
                "fr_FR",

            images:
                images.length > 0
                    ? images.map(url => ({
                        url,
                        alt: item.name
                    }))
                    : []
        },

        twitter: {
            card:
                images.length > 0
                    ? "summary_large_image"
                    : "summary",

            title:
                `${item.name} | Marchantiq`,

            description,

            images:
                images.length > 0
                    ? [images[0]]
                    : []
        }
    };
}


export default async function ItemPage({
    params
}) {
    const {
        category,
        slug
    } = await params;

    const dbCategory =
        URL_TO_CATEGORY[category];

    if (!dbCategory) {
        notFound();
    }

    const response =
        await getItemBySlug(slug);

    const item =
        response?.item;

    if (!item) {
        notFound();
    }


    /*
     * Vérifie que la catégorie présente
     * dans l'URL correspond bien à l'objet.
     */
    if (item.category !== dbCategory) {
        const correctCategory =
            CATEGORY_TO_URL[item.category];

        if (!correctCategory) {
            notFound();
        }

        permanentRedirect(
            `/objets/${correctCategory}/${item.slug}`
        );
    }


    const categoryTitle =
        CATEGORY_TITLES[item.category] ||
        item.category;

    const SITE_URL = (
        process.env.SITE_URL ||
        "http://127.0.0.1:3000"
    ).replace(/\/$/, "");

    const canonical =
        `${SITE_URL}/objets/${category}/${item.slug}`;

    const categoryUrl =
        `${SITE_URL}/objets/${category}`;

    const images =
        getAbsoluteImages(item);

    const itemImages =
        getImages(item);


    /*
     * ==========================
     * PRODUCT JSON-LD
     * ==========================
     */

    const productJsonLd = {
        "@context":
            "https://schema.org",

        "@type":
            "Product",

        name:
            item.name,

        description:
            item.description ||
            `${item.name} - ${categoryTitle}`,

        sku:
            item.uuid,

        url:
            canonical,

        category:
            categoryTitle,

        ...(images.length > 0 && {
            image: images
        }),

        ...(item.matiere && {
            material:
                item.matiere
        }),

        ...(item.price !== null &&
            item.price !== undefined && {
            offers: {
                "@type":
                    "Offer",

                url:
                    canonical,

                priceCurrency:
                    "EUR",

                price:
                    Number(
                        item.price
                    ).toFixed(2)
            }
        })
    };


    /*
     * ==========================
     * BREADCRUMB JSON-LD
     * ==========================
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
                    categoryUrl
            },

            {
                "@type":
                    "ListItem",

                position:
                    3,

                name:
                    item.name,

                item:
                    canonical
            }
        ]
    };


    return (
        <>
            {/* PRODUCT JSON-LD */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html:
                        JSON.stringify(
                            productJsonLd
                        ).replace(
                            /</g,
                            "\\u003c"
                        )
                }}
            />


            {/* BREADCRUMB JSON-LD */}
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


            <div className="itemDetails">
                <div className="box">

                    {/* ==========================
                        FIL D'ARIANE VISIBLE
                    ========================== */}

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

                        <Link
                            href={`/objets/${category}`}
                        >
                            {categoryTitle}
                        </Link>

                        <span>
                            ›
                        </span>

                        <span>
                            {item.name}
                        </span>
                    </nav>


                    <div className="itemDetails__content">
                        <h1 className="itemNameMobileVersion">
                            {item.name}
                        </h1>

                        {/* ==========================
                            INFORMATIONS
                        ========================== */}


                        <div className="itemDetails__infos">

                            <h1 className="itemNameDesktopVersion"> 
                                {item.name}
                            </h1>


                            {(item.isNew === 1 ||
                                item.isNew === true) && (
                                    <p className="itemDetails__new">
                                        Nouveau
                                    </p>
                                )}


                            {item.price !== null &&
                                item.price !== undefined && (
                                    <p>
                                        <strong>
                                            Prix :
                                        </strong>{" "}

                                        {Number(
                                            item.price
                                        ).toFixed(2)} €
                                    </p>
                                )}


                            <p>
                                <strong>
                                    Catégorie :
                                </strong>{" "}

                                {categoryTitle}
                            </p>


                            {item.artist && (
                                <p>
                                    <strong>
                                        Artiste / fabricant :
                                    </strong>{" "}

                                    {item.artist}
                                </p>
                            )}


                            {item.state && (
                                <p>
                                    <strong>
                                        État :
                                    </strong>{" "}

                                    {item.state}
                                </p>
                            )}


                            {item.matiere && (
                                <p>
                                    <strong>
                                        Matière :
                                    </strong>{" "}

                                    {item.matiere}
                                </p>
                            )}


                            {item.style && (
                                <p>
                                    <strong>
                                        Style :
                                    </strong>{" "}

                                    {item.style}
                                </p>
                            )}


                            {item.epoque && (
                                <p>
                                    <strong>
                                        Époque :
                                    </strong>{" "}

                                    {item.epoque}
                                </p>
                            )}


                            {item.year && (
                                <p>
                                    <strong>
                                        Année :
                                    </strong>{" "}

                                    {item.year}
                                </p>
                            )}


                            {item.longeur && (
                                <p>
                                    <strong>
                                        Longueur :
                                    </strong>{" "}

                                    {formatDimension(
                                        item.longeur
                                    )}
                                </p>
                            )}


                            {item.largeur && (
                                <p>
                                    <strong>
                                        Largeur :
                                    </strong>{" "}

                                    {formatDimension(
                                        item.largeur
                                    )}
                                </p>
                            )}


                            {item.hauteur && (
                                <p>
                                    <strong>
                                        Hauteur :
                                    </strong>{" "}

                                    {formatDimension(
                                        item.hauteur
                                    )}
                                </p>
                            )}


                            {item.profondeur && (
                                <p>
                                    <strong>
                                        Profondeur :
                                    </strong>{" "}

                                    {formatDimension(
                                        item.profondeur
                                    )}
                                </p>
                            )}


                            {item.diam && (
                                <p>
                                    <strong>
                                        Diamètre :
                                    </strong>{" "}

                                    {formatDimension(
                                        item.diam
                                    )}
                                </p>
                            )}


                            {item.description && (
                                <div className="itemDetails__description">

                                    <h2>
                                        Description
                                    </h2>

                                    <p>
                                        {item.description}
                                    </p>

                                </div>
                            )}


                            <Link
                                href={`/contact/${item.uuid}`}
                                className="btn"
                            >
                                <i className="fa-solid fa-check"></i> Me contacter
                            </Link>


                            <div className="itemDetails__back">
                                <Link
                                    href={`/objets/${category}`}
                                >
                                    Retour aux objets
                                </Link>
                            </div>

                        </div>


                        {/* ==========================
                            GALERIE
                        ========================== */}

                        <div className="itemDetails__gallery">

                            <ItemGallery
                                images={itemImages}
                                itemName={item.name}
                                itemUuid={item.uuid}
                            />

                        </div>

                    </div>


                    {/* ==========================
                        ADMIN
                    ========================== */}

                    <AdminItemActions
                        uuid={item.uuid}
                        category={item.category}
                    />

                </div>
            </div>
        </>
    );
}