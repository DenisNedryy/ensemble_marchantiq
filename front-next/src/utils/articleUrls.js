export function getArticleHref(article) {
    if (article.slug) {
        return `/articles/${encodeURIComponent(article.slug)}`;
    }

    return `/news/news-details/${encodeURIComponent(article.uuid)}`;
}
