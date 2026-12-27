import Image from "next/image";
import Link from "next/link";

import flyer_jf_1 from "../../assets/pictures/photos/flyer_jf_1.png";
import flyer_jf_2 from "../../assets/pictures/photos/flyer_jf_2.png";

export function Flyers() {
    return (
        <div className="flyers">

            <div className="flyers__container">

                <Link href="/contact">
                    <div className="flyer">

                        <Image
                            src={flyer_jf_2}
                            alt="Achat vente estimation d'antiquités"
                        />

                        {/* <div className="para_1">

                            <p
                                style={{
                                    fontFamily: "titres",
                                    fontWeight: "600"
                                }}
                            >
                                Achat Vente Estimation
                            </p>

                            <p className="flyer__para_1_2">
                                Envoyez moi des{" "}
                                <span className="red">
                                    photos
                                </span>
                            </p>

                            <p className="flyer__para_1_3">
                                de vos objets
                            </p>

                        </div> */}

                    </div>
                </Link>


                <div className="flyer">

                    <Image
                        src={flyer_jf_1}
                        alt="Antiquités et objets de collection"
                    />



                </div>

            </div>

        </div>
    );
}