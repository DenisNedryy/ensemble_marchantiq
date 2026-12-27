import { notFound } from "next/navigation";

import { getOneNews } from "../../../../services/news.js";

import { AddThreadForm } from "../../../../components/admin/AddThreadForm.jsx";
import { AdminNewsDetailActions } from "../../../../components/admin/AdminNewsDetailActions.jsx";
import { AdminThreadActions } from "../../../../components/admin/AdminThreadActions.jsx";
import { AdminThreadImageActions } from "../../../../components/admin/AdminThreadImageActions.jsx";

export async function generateMetadata({ params }) {
    const { uuid } = await params;

    const response = await getOneNews(uuid);
    const news = response?.oneNews;

    if (!news) {
        return {
            title: "Actualité introuvable | Marchantiq",
            description: "Cette actualité n'est plus disponible sur Marchantiq.",
            robots: {
                index: false,
                follow: false
            }
        };
    }

    const description = news.description
        ? news.description
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 160)
        : `Découvrez ${news.titre} sur Marchantiq.`;

    const HOST = process.env.NEXT_PUBLIC_API_HOST;
    const SITE_URL = process.env.SITE_URL;

    const image = news.img_url
        ? `${HOST}/api/images/news/${news.img_url}`
        : null;

    return {
        title: `${news.titre} | Marchantiq`,
        description,

        alternates: SITE_URL
            ? {
                canonical: `${SITE_URL}/news/news-details/${uuid}`
            }
            : undefined,

        openGraph: {
            title: `${news.titre} | Marchantiq`,
            description,
            type: "article",
            url: SITE_URL
                ? `${SITE_URL}/news/news-details/${uuid}`
                : undefined,
            images: image
                ? [
                    {
                        url: image,
                        alt: news.titre
                    }
                ]
                : []
        }
    };
}

export default async function NewsDetailsPage({ params }) {
    const { uuid } = await params;

    const response = await getOneNews(uuid);
    const news = response?.oneNews;

    if (!news) {
        notFound();
    }

    const HOST = process.env.NEXT_PUBLIC_API_HOST;

    return (
        <div className="newsFocus">
            <div className="box">
                <h1>Actualité</h1>

                <div className="actuality">

                    {/* ACTUALITÉ PRINCIPALE */}
                    <div className="actuality__news">
                        <p className="actuality__news--title">
                            {news.titre}
                        </p>

                        {news.description && (
                            <p className="news-description">
                                {news.description}
                            </p>
                        )}

                        {news.img_url && (
                            <img
                                src={`${HOST}/api/images/news/${news.img_url}`}
                                alt={news.titre}
                            />
                        )}
                    </div>

                    {/* ADMIN : MODIFIER / SUPPRIMER L'ACTUALITÉ */}
                    <AdminNewsDetailActions news={news} />

                    {/* ADMIN : AJOUTER UN CHAPITRE */}
                    <AddThreadForm newsUuid={news.uuid} />

                    {/* CHAPITRES */}
                    <div className="actuality__threads">
                        {news.threads?.length > 0 ? (
                            news.threads.map(thread => (
                                <div
                                    key={thread.uuid}
                                    className="actuality__threads__thread"
                                >
                                    {/* TITRE DU CHAPITRE */}
                                    {thread.sous_titre && (
                                        <h2 className="thread-soustitre inter">
                                            {thread.sous_titre}
                                        </h2>
                                    )}

                                    {/* DESCRIPTION DU CHAPITRE */}
                                    {thread.description && (
                                        <p className="thread-description inter-regular">
                                            {thread.description}
                                        </p>
                                    )}

                                    {/* ADMIN : ACTIONS SUR LE CHAPITRE */}
                                    <AdminThreadActions
                                        thread={thread}
                                    />

                                    {/* IMAGES DU CHAPITRE */}
                                    {thread.images?.length > 0 && (
                                        <div className="actuality__threads__thread__img">
                                            {thread.images.map((image, index) => (
                                                <div
                                                    key={image.uuid}
                                                    className="actuality__threads__thread__img__imgETlegend"
                                                >
                                                    {image.img_url && (
                                                        <img
                                                            src={`${HOST}/api/images/threads/${image.img_url}`}
                                                            alt={
                                                                image.commentaire ||
                                                                `${thread.sous_titre || news.titre} - image ${index + 1}`
                                                            }
                                                        />
                                                    )}

                                                    {image.commentaire && (
                                                        <p>
                                                            {image.commentaire}
                                                        </p>
                                                    )}

                                                    {/* ADMIN : ACTIONS SUR L'IMAGE */}
                                                    <AdminThreadImageActions
                                                        image={image}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))
                        ) : (
                            <p className="actuality__threads--empty">
                                Aucun chapitre pour le moment.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}