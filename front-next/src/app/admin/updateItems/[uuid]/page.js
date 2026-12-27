import { notFound } from "next/navigation";

import { getOneItem } from "../../../../services/items";
import { UpdateItemForm } from "../../../../components/admin/UpdateItemForm";


export const metadata = {
    title: "Modifier un objet | Marchantiq",
    robots: {
        index: false,
        follow: false
    }
};

export default async function UpdateItemPage({ params }) {
    const { uuid } = await params;

    const response = await getOneItem(uuid);
    const item = response?.item;

    if (!item) notFound();

    return (
        <div className="admin">
            <div className="box">
                <h2>Modifier l'objet</h2>

                <UpdateItemForm item={item} />
            </div>
        </div>
    );
}