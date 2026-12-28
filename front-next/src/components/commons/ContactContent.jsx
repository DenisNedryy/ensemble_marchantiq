"use client";

import Image from "next/image";
import { useRef } from "react";

import flyer1 from "../../assets/pictures/photos/flyer_decoupe_1.png";
import flyer2 from "../../assets/pictures/photos/flyer_decoupe_2.png";
import flyer3 from "../../assets/pictures/photos/flyer_decoupe_3.png";
import flyer4 from "../../assets/pictures/photos/flyer_decoupe_4.png";

import { ContactForm } from "../forms/ContactForm";

export function ContactContent({ uuid = null }) {
    const fly1Ref = useRef(null);
    const fly2Ref = useRef(null);
    const fly3Ref = useRef(null);
    const fly4Ref = useRef(null);

    function handleHover() {
        fly1Ref.current.style.transform = "translateX(-50px)";
        fly2Ref.current.style.transform = "translateX(50px)";
        fly3Ref.current.style.transform = "translateX(-50px)";
        fly4Ref.current.style.transform = "translateX(50px)";

        setTimeout(() => {
            fly4Ref.current.style.transform =
                "translateX(0) translateY(-200px) scale(2)";
        }, 300);
    }

    function handleHoverBack() {
        fly4Ref.current.style.transform =
            "translateX(50px) translateY(0) scale(1)";

        setTimeout(() => {
            fly1Ref.current.style.transform = "translateX(0)";
            fly2Ref.current.style.transform = "translateX(0)";
            fly3Ref.current.style.transform = "translateX(0)";
            fly4Ref.current.style.transform = "translateX(0)";
        }, 300);
    }

    return (
        <div className="contact">
            <div className="box boxContact1">
                <h1>Coordonnées</h1>

                <div className="contact__coordonées">
                    <div
                        className="contact__coordonées__flyer"
                        onMouseEnter={handleHover}
                        onMouseLeave={handleHoverBack}
                    >
                        <Image ref={fly1Ref} src={flyer1} alt="" />
                        <Image ref={fly2Ref} src={flyer2} alt="" />
                        <Image ref={fly3Ref} src={flyer3} alt="" />
                        <Image ref={fly4Ref} src={flyer4} alt="Carte de visite Marchantiq" />
                    </div>
                </div>
            </div>

            <div className="box">
                <h2>Contacter Marchantiq</h2>

                <div className="contact__contact">
                    <p className="contact__contact__para">
                        Vous avez une question sur l’un de nos objets ?
                    </p>

                    <p className="contact__contact__para">
                        Vous souhaitez obtenir une estimation et nous proposer
                        un échange ou un achat ?
                    </p>

                    <p className="contact__contact__para">
                        Pour toute demande, merci d’utiliser le formulaire de
                        contact ci-dessous.
                    </p>

                    <p className="contact__contact__addresseEmail">
                        Adresse email Marchantiq : march.jf@orange.fr
                    </p>
                </div>
<div>
    <p className="italic_notes">Les informations recueillies sur ce formulaire sont enregistrées par MARCHANTIQ  afin de répondre à votre demande de renseignement ou d'estimation. Elles sont conservées pendant le temps nécessaire au traitement de votre demande (et au maximum 3 ans après le dernier contact) et sont uniquement destinées à MARCHANTIQ.
Conformément au RGPD, vous pouvez exercer votre droit d'accès, de rectification ou de suppression de vos données en nous contactant à l'adresse : march.jf@orange.fr. Pour en savoir plus, consultez notre Politique de confidentialité.</p>
</div>
                <ContactForm uuid={uuid} />
            </div>
        </div>
    );
}