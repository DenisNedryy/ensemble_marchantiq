import { getArticleHref } from "../../utils/articleUrls.js";
import Link from "next/link";

export function ShowCase_articles({ news }) {
    if (!news) return null;

    const HOST = process.env.NEXT_PUBLIC_API_HOST;

    function truncate(str, n) {
        return str && str.length > n ? `${str.substring(0, n)}...` : str;
    }

    return (
        <div className="showCaseArticles">
            <div className="box">
                <h2>À la une</h2>

                <div className="showCaseArticles__container">
                    <img
                        src={`${HOST}/api/images/news/${news.img_url}`}
                        alt={news.titre || "Actualité Marchantiq"}
                    />

                    <Link href={getArticleHref(news)}>
                        <button className="btn jump">Visiter</button>
                    </Link>

                    <div className="showCaseArticles__container__textContainer">
                        <p className="showCaseArticles__container__textContainer--title">
                            {news.titre}
                        </p>

                        <p className="showCaseArticles__container__textContainer--description">
                            {truncate(news.description, 235)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}