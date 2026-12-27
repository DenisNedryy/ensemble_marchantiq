"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { signIn, signUp } from "../../services/users";
import { useAuth } from "../../contexts/AuthContext";

export function AuthPanel() {
    const [mode, setMode] = useState("connexion");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const { dispatch } = useAuth();
    const router = useRouter();

    async function handleConnexion(e) {
        e.preventDefault();

        const form = e.currentTarget;

        const data = {
            email: form.email.value,
            password: form.password.value
        };

        setLoading(true);
        setMessage("");

        const response = await signIn(data);

        setLoading(false);

        if (!response.ok) {
            dispatch({ type: "LOGOUT" });
            setMessage(
                response.data?.message ||
                "Email ou mot de passe incorrect."
            );
            return;
        }

        dispatch({ type: "SET_USER" });
        form.reset();
        router.push("/");
        router.refresh();
    }

    async function handleInscription(e) {
        e.preventDefault();

        const form = e.currentTarget;

        const data = {
            name: form.name.value,
            email: form.email.value,
            password: form.password.value,
            magicWord: form.magicWord.value
        };

        setLoading(true);
        setMessage("");

        const response = await signUp(data);

        setLoading(false);

        if (!response.ok) {
            setMessage(
                response.data?.message ||
                "Impossible de créer le compte."
            );
            return;
        }

        form.reset();
        setMessage("Compte créé. Vous pouvez maintenant vous connecter.");
        setMode("connexion");
    }

    return (
        <div className="auth">
            <div className="box">
                {mode === "connexion" ? (
                    <>
                        <h2>Connexion</h2>

                        <form onSubmit={handleConnexion}>
                            <div>
                                <label htmlFor="email-connection">
                                    Email :
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    id="email-connection"
                                    placeholder="ex: monEmail@gmail.fr"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="password-connection">
                                    Mot de passe :
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    id="password-connection"
                                    placeholder="Mot de passe"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn"
                                disabled={loading}
                            >
                                <i className="fa fa-check" />
                                {loading ? "Connexion..." : "Envoyer"}
                            </button>
                        </form>

                        <p
                            className="toggleAuth-para"
                            onClick={() => {
                                setMode("inscription");
                                setMessage("");
                            }}
                        >
                            Pas encore inscrit ?
                        </p>
                    </>
                ) : (
                    <>
                        <h2>Inscription</h2>

                        <form onSubmit={handleInscription}>
                            <div>
                                <label htmlFor="name-inscription">
                                    Nom :
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    id="name-inscription"
                                    placeholder="ex: monNom"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="email-inscription">
                                    Email :
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    id="email-inscription"
                                    placeholder="ex: monEmail@gmail.fr"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="password-inscription">
                                    Mot de passe :
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    id="password-inscription"
                                    placeholder="Mot de passe"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="magicWord-inscription">
                                    Clef de sécurité :
                                </label>

                                <input
                                    type="password"
                                    name="magicWord"
                                    id="magicWord-inscription"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn"
                                disabled={loading}
                            >
                                <i className="fa fa-check" />
                                {loading ? "Inscription..." : "Envoyer"}
                            </button>
                        </form>

                        <p
                            className="toggleAuth-para"
                            onClick={() => {
                                setMode("connexion");
                                setMessage("");
                            }}
                        >
                            Déjà inscrit ?
                        </p>
                    </>
                )}

                {message && (
                    <p className="auth-message">
                        {message}
                    </p>
                )}
            </div>
        </div>
    );
}