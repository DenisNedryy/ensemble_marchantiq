import { getNews } from "../services/news";
import { getItems } from "../services/items";

import { NewsRotator } from "../components/commons/NewsRotator";
import { ShowCase_items } from "../components/commons/ShowCase_items";
import { Flyers } from "../components/commons/Flyers.jsx";

export default async function Home() {
    const [newsResponse, itemsResponse] = await Promise.all([
        getNews(),
        getItems()
    ]);

    const news = newsResponse.news || [];
    const items = itemsResponse.items || [];

    const newItems = items.filter(item => item.isNew === 1);

    return (
        <div className="accueil">
            <NewsRotator news={news} />
            <ShowCase_items items={newItems} />
            <Flyers />
        </div>
    );
}