import { AddNewsForm } from "../../../components/admin/AddNewsForm.jsx";

export const metadata = {
    title: "Ajouter une actualité | Marchantiq",
    robots: {
        index: false,
        follow: false
    }
};

export default function AddNewsPage() {
    return (
        <div className="admin">
            <div className="box">
                <h2>
                    Créer une actualité
                </h2>

                <AddNewsForm />
            </div>
        </div>
    );
}