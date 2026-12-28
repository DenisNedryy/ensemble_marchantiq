import Link from "next/link";
import { getArticleHref } from "../../utils/articleUrls.js";
import { ImageLightbox } from "../../components/ImageLightbox.jsx";

import {
    getNews,
    getNewsByCategory
} from "../../services/news.js";

import { NewsCategoryForm } from "../../components/forms/NewsCategoryForm.jsx";
import { AdminNewsActions } from "../../components/admin/AdminNewsActions.jsx";

export const metadata = {
    title: "les carnets du collectionneur | Marchantiq",
    description:
        "Actualités, histoires et découvertes autour des antiquités et objets de collection."
};

export default async function NewsPage({
    searchParams
}) {
    const query = await searchParams;

    const category = query.category || "toutes";
    const page = Math.max(
        1,
        Number(query.page) || 1
    );

    const response =
        category === "toutes"
            ? await getNews()
            : await getNewsByCategory(category);

    const news = response?.news || [];

    const newsPerPage = 6;
    const nbPages = Math.ceil(
        news.length / newsPerPage
    );

    const start =
        (page - 1) * newsPerPage;

    const displayedNews = [...news]
        .reverse()
        .slice(
            start,
            start + newsPerPage
        );

    const HOST =
        process.env.NEXT_PUBLIC_API_HOST;

    return (
        <div className="newsCorner">
            <div className="box">
                <h1>
                    les carnets du collectionneur
                </h1>

                <AdminNewsActions />

                <NewsCategoryForm />

                {displayedNews.length > 0 ? (
                    <>
                        <div className="displayNews">
                            {displayedNews.map(
                                (article, index) => (
                                    <div
                                        key={article.uuid}
                                        className="displayNews__container item-fade-in"
                                        style={{
                                            animationDelay:
                                                `${index * 100}ms`
                                        }}
                                    >
                                        <div className="displayNews__container__img">
                                            {article.img_url && (
                                                <div className="displayNews__container__img">
                                                    {article.img_url && (
                                                        <ImageLightbox
                                                            src={`${HOST}/api/images/news/${article.img_url}`}
                                                            alt={article.titre}
                                                        />
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        <div className="displayNews__container__text">
                                            <p>
                                                {article.titre?.length > 135
                                                    ? `${article.titre.substring(
                                                        0,
                                                        135
                                                    )}...`
                                                    : article.titre
                                                }
                                            </p>

                                            <Link
                                                href={
                                                    getArticleHref(article)
                                                }
                                            >
                                                <button
                                                    type="button"
                                                    className="btn"
                                                >
                                                    Visiter
                                                </button>
                                            </Link>
                                        </div>
                                    </div>
                                )
                            )}
                        </div>

                        {nbPages > 1 && (
                            <div className="pagination">
                                {Array.from(
                                    {
                                        length: nbPages
                                    },
                                    (_, index) =>
                                        index + 1
                                ).map(number => {
                                    const href =
                                        category === "toutes"
                                            ? `/news?page=${number}`
                                            : `/news?category=${category}&page=${number}`;

                                    return (
                                        <Link
                                            key={number}
                                            href={href}
                                            className={
                                                number === page
                                                    ? "active"
                                                    : ""
                                            }
                                        >
                                            {number}
                                        </Link>
                                    );
                                })}
                            </div>
                        )}
                    </>
                ) : (
                    <p
                        style={{
                            marginTop: "50px"
                        }}
                    >
                        Aucun article n’a été créé
                        pour le moment.
                    </p>
                )}
            </div>
        </div>
    );
}