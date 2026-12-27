import { getNews } from "../services/news";
import { getItems } from "../services/items";

import { ShowCase_articles } from "../components/commons/ShowCase_articles";
import { ShowCase_items } from "../components/commons/ShowCase_items";
import { Flyers } from "../components/commons/Flyers.jsx";

export default async function Home() {
    const [newsResponse, itemsResponse] = await Promise.all([
        getNews(),
        getItems()
    ]);

    const news = newsResponse.news || [];
    const items = itemsResponse.items || [];

    // const latestNews = news.length > 0 ? news[news.length - 1] : null;
    const randomNews = news.length > 0 ? news[Math.floor(Math.random() * news.length)] : null;
    const newItems = items.filter(item => item.isNew === 1);

    return (
        <div className="accueil">
            <ShowCase_articles news={randomNews} />
            <ShowCase_items items={newItems} />
            <Flyers />
        </div>
    );
}