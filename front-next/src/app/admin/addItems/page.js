import { AddItemWizard } from "../../../components/admin/addItems/AddItemWizard.jsx";

export const metadata = {
    title: "Ajouter un objet | Marchantiq",
    robots: {
        index: false,
        follow: false
    }
};

export default function AddItemsPage() {
    return (
        <div className="admin">
            <div className="box">
                <h1>Ajouter un objet</h1>

                <AddItemWizard />
            </div>
        </div>
    );
}