import { AddItemWizard } from "../../../components/admin/AddItemWizard";

export const metadata = {
    title: "Ajouter un objet | Marchantiq",
    robots: {
        index: false,
        follow: false
    }
};

export default function AddItemPage() {
    return (
        <div className="admin">
            <div className="box">
                <h2>Ajouter un objet</h2>
                <AddItemWizard />
            </div>
        </div>
    );
}