const HOST = process.env.NEXT_PUBLIC_API_HOST;

async function request(url, options = {}) {
    try {
        const response = await fetch(`${HOST}${url}`, {
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            },
            ...options
        });

        let data = {};

        try {
            data = await response.json();
        } catch {}

        return {
            status: response.status,
            ok: response.ok,
            data
        };
    } catch (error) {
        console.error(error);

        return {
            status: 500,
            ok: false,
            data: {
                message: "Erreur de connexion au serveur"
            }
        };
    }
}

export function signUp(data) {
    return request("/api/auth/signUp", {
        method: "POST",
        body: JSON.stringify(data)
    });
}

export function signIn(data) {
    return request("/api/auth/signIn", {
        method: "POST",
        body: JSON.stringify(data)
    });
}

export function disconnect() {
    return request("/api/auth/disconnect", {
        method: "POST"
    });
}

export function isUserConnected() {
    return request("/api/auth/isUserConnected", {
        method: "GET"
    });
}