"use client";

import { useState } from "react";

import { PhoneNumberField } from "./PhoneNumberField";
import { sendMail } from "../../services/mails";

export function ContactForm({ uuid }) {
    const [phone, setPhone] = useState("");
    const [loading, setLoading] = useState(false);
    const [messageStatus, setMessageStatus] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);

        formData.set("phone", phone || "");

        if (uuid) {
            formData.set("items_uuid", uuid);
        }

        setLoading(true);
        setMessageStatus("");

        const response = await sendMail(formData);

        setLoading(false);

        if (response.ok) {
            setMessageStatus("Votre message a bien été envoyé.");
            form.reset();
            setPhone("");
        } else {
            setMessageStatus(
                response.data?.message || "Une erreur est survenue."
            );
        }
    }

    return (
        <div className="contactForm">
            <form onSubmit={handleSubmit}>
                <div className="form__direction__container">
                    <div className="form__left">
                        <div>
                            <label>Nom :</label>
                            <input type="text" name="name" required />
                        </div>

                        <div>
                            <label>Email :</label>
                            <input type="email" name="email" required />
                        </div>

                        <div>
                            <label>Image :</label>
                            <input
                                type="file"
                                name="img_url"
                                accept="image/jpeg,image/png,image/webp"
                            />
                        </div>
                    </div>

                    <div className="form__right">
                        <div>
                            <label>Prénom :</label>
                            <input type="text" name="prenom" required />
                        </div>

                        <PhoneNumberField
                            value={phone}
                            onChange={setPhone}
                        />
                    </div>
                </div>

                <div className="contactForm__rest">
                    <div>
                        <label>Objet du message :</label>

                        <input
                            type="text"
                            name="subject"
                            defaultValue="Marchantiq - Demande de renseignement"
                            required
                        />
                    </div>

                    <div>
                        <label>Message :</label>
                        <textarea name="message" required />
                    </div>
                </div>

                <div className="btnContainer">
                    <button
                        type="submit"
                        className="btn"
                        disabled={loading}
                    >
                        {loading ? "Envoi..." : "Envoyer"}
                    </button>
                </div>

                {messageStatus && <p>{messageStatus}</p>}
            </form>
        </div>
    );
}