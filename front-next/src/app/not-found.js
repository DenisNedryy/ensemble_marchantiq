import Link from "next/link";
import Image from "next/image";

import notFound404 from "../assets/pictures/photos/notFound404.png";

export const metadata = {
    title: "Page introuvable | Marchantiq",
    robots: {
        index: false,
        follow: true
    }
};

export default function NotFound() {
    return (
        <div className="notFoundPage">
            <div className="box">

                <h1>Page introuvable</h1>

                <p>
                    La page ou l'objet que vous recherchez n'existe plus
                    ou a été déplacé.
                </p>

                <Image
                    src={notFound404}
                    alt="Page introuvable"
                    className="imgNotFound"
                />

                <div className="notFoundPage__links">

                    <Link
                        href="/"
                        className="btn"
                    >
                        Retour à l'accueil
                    </Link>

                    <Link
                        href="/objets/mobilier"
                        className="btn"
                    >
                        Voir les objets
                    </Link>

                </div>

            </div>
        </div>
    );
}