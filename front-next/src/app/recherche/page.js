import Link from "next/link";
import Image from "next/image";

import { getItemsByResearch } from "../../services/items.js";
import notFound404 from "../../assets/pictures/photos/notFound404.png";

const categoryMap = {
    mobilier: "mobilier",
    bibelot: "bibelots",
    militaria: "militaria",
    livre: "livres",
    numismatique: "numismatique",
    tableau: "tableaux",
    "carte-postale": "cartes-postales",
    divers: "divers"
};

export const metadata = {
    title: "Recherche | Marchantiq",
    robots: {
        index: false,
        follow: true
    }
};

export default async function SearchPage({ searchParams }) {
    const params = await searchParams;

    const searchedValue =
        typeof params?.q === "string"
            ? params.q.trim()
            : "";

    const page = Math.max(
        1,
        Number(params?.page) || 1
    );

    let items = [];

    if (searchedValue) {
        const response =
            await getItemsByResearch(
                searchedValue
            );

        items = response?.items || [];
    }

    const itemsPerPage = 6;

    const nbPages = Math.ceil(
        items.length / itemsPerPage
    );

    const start =
        (page - 1) * itemsPerPage;

    const displayedItems =
        items.slice(
            start,
            start + itemsPerPage
        );

    const HOST =
        process.env.NEXT_PUBLIC_API_HOST;

    return (
        <div className="searchItems">
            <div className="items">
                <div className="box">

                    <h2>
                        {searchedValue
                            ? `Résultats pour « ${searchedValue} »`
                            : "Recherche"
                        }
                    </h2>

                    {searchedValue && displayedItems.length > 0 ? (
                        <div className="items__container">
                            {displayedItems.map((item, index) => {
                                const category =
                                    categoryMap[item.category];

                                const firstImage =
                                    item.images?.[0] ||
                                    item.img_url?.[0];

                                const href =
                                    category && item.slug
                                        ? `/objets/${category}/${item.slug}`
                                        : category
                                            ? `/objets/${category}`
                                            : "/";

                                return (
                                    <Link
                                        key={item.uuid}
                                        href={href}
                                        className="items__container__item item-fade-in"
                                        style={{
                                            animationDelay:
                                                `${index * 100}ms`
                                        }}
                                    >
                                        {item.isNew === 1 && (
                                            <div className="items__container__item--banner">
                                                Nouveau
                                            </div>
                                        )}

                                        {firstImage?.img_url && (
                                            <img
                                                src={`${HOST}/api/images/items/${firstImage.img_url}`}
                                                alt={item.name}
                                            />
                                        )}

                                        <div className="items__container__item__text">

                                            <p className="items__container__item__text--name">
                                                {item.name}
                                            </p>

                                            <p className="items__container__item__text--price">
                                                {Number(item.price).toFixed(2)}

                                                <span className="symbol-euro">
                                                    €
                                                </span>
                                            </p>

                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    ) : searchedValue ? (
                        <div className="searchItems__notFound">
                            <h3>
                                Aucun objet trouvé
                            </h3>

                            <Image
                                src={notFound404}
                                alt="Aucun objet trouvé"
                                className="imgNotFound"
                            />
                        </div>
                    ) : (
                        <p>
                            Saisissez un terme dans la barre de recherche.
                        </p>
                    )}

                    {nbPages > 1 && (
                        <div className="pagination">
                            {Array.from(
                                {
                                    length: nbPages
                                },
                                (_, index) =>
                                    index + 1
                            ).map(number => (
                                <Link
                                    key={number}
                                    href={
                                        `/recherche?q=${encodeURIComponent(
                                            searchedValue
                                        )}&page=${number}`
                                    }
                                    className={
                                        number === page
                                            ? "active"
                                            : ""
                                    }
                                >
                                    {number}
                                </Link>
                            ))}
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}