import { getItems } from "../services/items.js";
import { getNews } from "../services/news.js";
import { getArticleHref } from "../utils/articleUrls.js";

const CATEGORY_TO_URL = {
    mobilier: "mobilier",
    bibelot: "bibelots",
    militaria: "militaria",
    livre: "livres",
    numismatique: "numismatique",
    tableau: "tableaux",
    "carte-postale": "cartes-postales",
    divers: "divers"
};

export default async function sitemap() {
    const SITE_URL = (
        process.env.SITE_URL ||
        "http://localhost:3000"
    ).replace(/\/$/, "");

    let items = [];
    let news = [];

    try {
        const [
            itemsResponse,
            newsResponse
        ] = await Promise.all([
            getItems(),
            getNews()
        ]);

        items =
            itemsResponse?.items || [];

        news =
            newsResponse?.news || [];

    } catch (error) {
        console.error(
            "SITEMAP ERROR :",
            error
        );
    }

    /*
     * Pages publiques fixes
     */
    const staticPages = [
        {
            url: SITE_URL,
            changeFrequency: "weekly",
            priority: 1
        },
        {
            url: `${SITE_URL}/presentation`,
            changeFrequency: "monthly",
            priority: 0.7
        },
        {
            url: `${SITE_URL}/news`,
            changeFrequency: "weekly",
            priority: 0.8
        },
        {
            url: `${SITE_URL}/contact`,
            changeFrequency: "monthly",
            priority: 0.6
        }
    ];

    /*
     * Catégories objets
     */
    const categoryPages = Object.values(
        CATEGORY_TO_URL
    ).map(category => ({
        url:
            `${SITE_URL}/objets/${category}`,
        changeFrequency: "weekly",
        priority: 0.8
    }));

    /*
     * Fiches objets
     */
    const itemPages = items
        .filter(item => {
            return (
                item.slug &&
                item.category &&
                CATEGORY_TO_URL[item.category]
            );
        })
        .map(item => {
            const category =
                CATEGORY_TO_URL[
                    item.category
                ];

            return {
                url:
                    `${SITE_URL}/objets/${category}/${item.slug}`,
                changeFrequency: "weekly",
                priority: 0.9
            };
        });

    /*
     * Actualités
     */
    const newsPages = news
        .filter(article => article.slug)
        .map(article => ({
            url:
                `${SITE_URL}${getArticleHref(article)}`,
            changeFrequency: "monthly",
            priority: 0.8
        }));

    return [
        ...staticPages,
        ...categoryPages,
        ...itemPages,
        ...newsPages
    ];
}