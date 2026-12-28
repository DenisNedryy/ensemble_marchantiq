import Link from "next/link";

export const metadata = {
    title: "Conditions générales d'utilisation | Marchantiq",
    description: "Consultez les conditions générales d'utilisation de Marchantiq."
};

export default function CGU() {
    return (
        <main className="cgv">
            <h1>Conditions générales d'utilisation</h1>

            <p className="cgv__date">
                En vigueur au 1er septembre 2026
            </p>

            <section>
                <h2>Article 1 — Objet</h2>

                <p>
                    Les présentes Conditions Générales d'Utilisation
                    (CGU) ont pour objet d'encadrer l'accès et
                    l'utilisation du site internet marchantiq.fr,
                    édité par Marchais Jean-François, Entrepreneur
                    Individuel exerçant sous le nom commercial
                    MARCHANTIQ, notamment concernant le service gratuit
                    de diffusion d'annonces et de mise en relation entre
                    propriétaires d'objets et acheteurs potentiels.
                </p>

                <p>
                    <strong>Note :</strong> Les ventes d'objets
                    appartenant en propre à MARCHANTIQ sont régies
                    exclusivement par nos{" "}
                    <Link href="/cgv">
                        Conditions Générales de Vente (CGV)
                    </Link>.
                </p>
            </section>

            <section>
                <h2>
                    Article 2 — Rôle d'intermédiaire et absence de dépôt
                </h2>

                <p>
                    En dehors de son propre catalogue d'antiquités,
                    MARCHANTIQ met à disposition un espace permettant
                    à des tiers (particuliers ou professionnels) de
                    proposer à la vente des objets leur appartenant.
                </p>

                <p>
                    Dans ce cadre, MARCHANTIQ agit uniquement en qualité
                    d'hébergeur et d'intermédiaire technique de mise en
                    relation. Ce service est strictement gratuit :
                    MARCHANTIQ ne perçoit aucune commission sur les
                    ventes et n'encaisse aucun fonds pour le compte
                    des vendeurs.
                </p>

                <p>
                    Les objets présentés dans cette rubrique ne font
                    l'objet d'aucun dépôt-vente : ils restent
                    physiquement conservés au domicile ou dans les
                    locaux de leur propriétaire et n'ont pas fait
                    l'objet d'une expertise physique préalable par
                    MARCHANTIQ.
                </p>
            </section>

            <section>
                <h2>
                    Article 3 — Formation de la vente et garanties légales
                </h2>

                <p>
                    La mise en relation s'effectue directement entre
                    le vendeur tiers et l'acheteur intéressé par le
                    formulaire de contact du site MARCHANTIQ.fr.
                    Après cette mise en relation assurée par le site,
                    les parties communiquent directement entre elles.
                    Le contrat de vente, le paiement et les modalités
                    de retrait ou de livraison sont convenus directement
                    entre eux, en dehors du site.
                </p>

                <p>
                    La qualité du vendeur (particulier ou professionnel)
                    est précisée sur chaque annonce :
                </p>

                <ul>
                    <li>
                        <strong>Si le vendeur est un particulier :</strong>{" "}
                        La transaction est soumise aux règles du Code
                        civil. L'acheteur est informé qu'il ne bénéficie
                        ni du droit de rétractation de 14 jours, ni de
                        la garantie légale de conformité prévus par le
                        Code de la consommation.
                    </li>

                    <li>
                        <strong>Si le vendeur est un professionnel :</strong>{" "}
                        La transaction est soumise aux dispositions du
                        Code de la consommation applicables entre
                        professionnels et consommateurs.
                    </li>
                </ul>
            </section>

            <section>
                <h2>Article 4 — Responsabilité</h2>

                <p>
                    Les annonces sont publiées sous la seule
                    responsabilité de leurs auteurs, qui garantissent
                    être les propriétaires légitimes des biens et
                    disposer du droit de les vendre.
                </p>

                <p>
                    MARCHANTIQ ne saurait être tenu responsable de
                    l'exactitude des descriptions, de l'état réel ou
                    de l'authenticité des objets proposés par des tiers,
                    ni de la bonne exécution de la vente (paiement,
                    livraison, vices cachés).
                </p>
            </section>

            <section>
                <h2>Article 5 — Classement et modération des annonces</h2>

                <p>
                    Les annonces sont affichées par défaut selon un
                    critère chronologique (des plus récentes aux plus
                    anciennes) ou par catégorie d'objets.
                    MARCHANTIQ se réserve le droit de refuser ou de
                    retirer sans préavis toute annonce manifestement
                    illicite, trompeuse ou ne respectant pas l'esprit
                    du site.
                </p>
            </section>

            <section>
                <h2>Article 6 — Propriété intellectuelle</h2>

                <p>
                    L'ensemble des éléments du site (textes, logos,
                    charte graphique) est protégé par le droit d'auteur.
                    En transmettant des photographies et descriptions
                    pour publication, le vendeur tiers autorise
                    MARCHANTIQ à les diffuser gratuitement sur le site
                    pendant toute la durée de mise en ligne de l'annonce.
                </p>
            </section>
        </main>
    );
}