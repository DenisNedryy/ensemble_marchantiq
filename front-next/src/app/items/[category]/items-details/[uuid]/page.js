import {
    notFound,
    permanentRedirect
} from "next/navigation";

import {
    getOneItem
} from "../../../../../services/items.js";

const categoryMap = {
    mobilier: "mobilier",
    bibelot: "bibelots",
    militaria: "militaria",
    livre: "livres",
    numismatique: "numismatique",
    tableau: "tableaux",
    "carte-postale": "cartes-postales",
    divers: "divers"
};

export default async function OldItemPage({ params }) {
    const { uuid } = await params;

    const response =
        await getOneItem(uuid);

    const item =
        response?.item;

    if (!item) {
        notFound();
    }

    const category =
        categoryMap[item.category];

    if (
        !category ||
        !item.slug
    ) {
        notFound();
    }

    permanentRedirect(
        `/objets/${category}/${item.slug}`
    );
}