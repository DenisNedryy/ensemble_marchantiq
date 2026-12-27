"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function NewsCategoryForm() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const currentCategory = searchParams.get("category") || "toutes";

    function handleChange(e) {
        const category = e.target.value;

        if (category === "toutes") {
            router.push("/news");
        } else {
            router.push(`/news?category=${category}`);
        }
    }

    return (
        <form>
            <div>
                <label htmlFor="categorie">
                    Sélectionner une catégorie :
                </label>

                <select
                    name="category"
                    id="categorie"
                    value={currentCategory}
                    onChange={handleChange}
                >
                    <option value="toutes">Toutes</option>
                    <option value="mobilier">Mobilier</option>
                    <option value="bibelot">Bibelot</option>
                    <option value="militaria">Militaria</option>
                    <option value="livre">Livre</option>
                    <option value="numismatique">Numismatique</option>
                    <option value="tableau">Tableau</option>
                    <option value="carte-postale">Carte postale</option>
                    <option value="divers">Divers</option>
                </select>
            </div>
        </form>
    );
}