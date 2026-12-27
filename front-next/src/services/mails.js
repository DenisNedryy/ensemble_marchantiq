const HOST = process.env.NEXT_PUBLIC_API_HOST;

export async function sendMail(data) {
    try {
        const response = await fetch(`${HOST}/api/mails`, {
            method: "POST",
            credentials: "include",
            body: data
        });

        const result = await response.json();

        return {
            ok: response.ok,
            status: response.status,
            data: result
        };
    } catch (error) {
        console.error("Erreur envoi mail :", error);

        return {
            ok: false,
            status: 500,
            data: { message: "Impossible d'envoyer le message." }
        };
    }
}