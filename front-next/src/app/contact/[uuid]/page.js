import { ContactContent } from "../../../components/commons/ContactContent";

export const metadata = {
    title: "Demande concernant un objet | Marchantiq",
    description: "Contactez Marchantiq au sujet d'un objet de la collection."
};

export default async function ContactItemPage({ params }) {
    const { uuid } = await params;

    return <ContactContent uuid={uuid} />;
}