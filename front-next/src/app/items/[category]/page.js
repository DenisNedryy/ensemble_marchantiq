import {
    notFound,
    permanentRedirect
} from "next/navigation";

const oldCategoryMap = {
    furniture: "mobilier",
    "knick-knacks": "bibelots",
    militaria: "militaria",
    books: "livres",
    numismatics: "numismatique",
    paintings: "tableaux",
    postcards: "cartes-postales",
    miscellaneous: "divers"
};

export default async function OldCategoryPage({ params }) {
    const { category } = await params;

    const newCategory =
        oldCategoryMap[category];

    if (!newCategory) {
        notFound();
    }

    permanentRedirect(
        `/objets/${newCategory}`
    );
}