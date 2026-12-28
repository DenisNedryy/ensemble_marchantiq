import Link from "next/link";

export function Footer() {
    return (
        <footer>
            <div className="footerContainer">
                <div className="footerContainer__top">
                    <div className="footerContainer__top__left">
                        <p>
                            <span className="inital-red">M</span>
                            <span className="main-title">archantiq</span>
                        </p>
                    </div>

                    <div className="footerContainer__top__right">
                        <div className="footerContainer__top__right--category">
                            <p className="description">Informations de contact</p>
                            <ul>
                                <li>Adresse : 9 Lieu-dit Le Clos Chausson, 86530 Availles-en-Châtellerault
                                    <br /> (à vérifier selon votre domiciliation)</li>
                                <li>Numéro de téléphone: 06 12 36 00 87</li>
                                <li>Adresse e-mail: march.js@orange.fr</li>
                                <Link href="/contact"><li>Contact : 06 12 36 00 87 | march.jf@orange.fr</li></Link>
                            </ul>
                        </div>

                        <div className="footerContainer__top__right--category">
                            <p className="description">Liens utiles</p>
                            <ul>
                                <Link href="/presentation"><li>À propos / Qui sommes-nous</li></Link>
                                <Link href="/"><li>Accueil</li></Link>
                                <Link href="/items/furniture"><li>Mobilier</li></Link>
                                <Link href="/news"><li>Le coin des collectionneurs</li></Link>
                            </ul>
                        </div>

                        <div className="footerContainer__top__right--category">
                            <p className="description">Obligations légales</p>
                            <ul>
                                <li>Éditeur du site : Marchais Jean-François, Entrepreneur Individuel (EI) — Nom commercial : Marchantiq</li>
                                <li>Hébergeur : o2switch — Chemin des Pardiaux, 63000 Clermont-Ferrand — Tél. : 04 44 44 60 40</li>
                                <li>Immatriculation : SIRET 818 279 408 00012 — RCS Poitiers</li>
                                <li>Directeur de la publication : Marchais Jean-François</li>
                                <li>
                                    <Link href="/cgv">
                                        Conditions générales de vente
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/cgu">Conditions générales d'utilisation</Link>
                                </li>
                                <li>
                                    <a
                                        href="/documents/attestation-propriete.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Attestation de propriété et charte de diffusion
                                    </a>
                                </li>
                                <a
                                    href="/documents/formulaire-retractation.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Télécharger le formulaire de rétractation (PDF)
                                </a>
                                <li>
                                    <Link href="/politique-confidentialite">
                                        Politique de confidentialité
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footerContainer__bot"></div>
            </div>
        </footer>
    );
}