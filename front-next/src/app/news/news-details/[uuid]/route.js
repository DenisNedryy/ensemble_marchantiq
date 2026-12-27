import { permanentRedirect } from "next/navigation";
import { getOneNews } from "../../../../services/news.js";
import { getArticleHref } from "../../../../utils/articleUrls.js";

export async function GET(request, { params }) {
    const { uuid } = await params;
    const { oneNews: article } = await getOneNews(uuid, { strict: true });

    if (!article) {
        return new Response("Article introuvable", { status: 404 });
    }

    // Protéger les anciennes URLs pendant la migration : pas de boucle.
    if (!article.slug) {
        return new Response("Article temporairement indisponible", {
            status: 503,
            headers: { "Retry-After": "60" }
        });
    }

    permanentRedirect(getArticleHref(article));
}
