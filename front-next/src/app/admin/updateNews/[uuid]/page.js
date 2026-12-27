import { notFound } from "next/navigation";

import { getOneNews } from "../../../../services/news.js";
import { UpdateNewsForm } from "../../../../components/admin/UpdateNewsForm.jsx";

export const metadata = {
    title: "Modifier une actualité | Marchantiq",
    robots: {
        index: false,
        follow: false
    }
};

export default async function UpdateNewsPage({ params }) {
    const { uuid } = await params;

    const response = await getOneNews(uuid);
    const news = response?.oneNews;

    if (!news) {
        notFound();
    }

    return (
        <div className="admin">
            <div className="box">
                <h1>
                    Modifier l'actualité
                </h1>

                <UpdateNewsForm news={news} />
            </div>
        </div>
    );
}