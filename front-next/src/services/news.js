const API_HOST = process.env.API_HOST;
const PUBLIC_API_HOST = process.env.NEXT_PUBLIC_API_HOST;

export async function getNews() {
    try {
        const response = await fetch(`${API_HOST}/api/news`, {
            cache: "no-store"
        });

        if (!response.ok) return { news: [] };

        return response.json();
    } catch (error) {
        console.error("Erreur récupération news :", error);
        return { news: [] };
    }
}

export async function getNewsByCategory(category) {
    try {
        const response = await fetch(
            `${API_HOST}/api/news/byCategory/${encodeURIComponent(category)}`,
            {
                cache: "no-store"
            }
        );

        if (!response.ok) return { news: [] };

        return response.json();
    } catch (error) {
        console.error("Erreur récupération news catégorie :", error);
        return { news: [] };
    }
}

async function fetchOneNews(path) {
    const response = await fetch(`${API_HOST}/api/news/${path}`, {
        cache: "no-store"
    });

    if (response.status === 404) {
        return { oneNews: null };
    }

    if (!response.ok) {
        throw new Error(`Erreur API actualités : ${response.status}`);
    }

    return response.json();
}

export async function getOneNews(uuid, { strict = false } = {}) {
    try {
        return await fetchOneNews(encodeURIComponent(uuid));
    } catch (error) {
        if (strict) throw error;

        console.error("Erreur récupération news :", error);
        return { oneNews: null };
    }
}

export async function getNewsBySlug(slug) {
    return fetchOneNews(`bySlug/${encodeURIComponent(slug)}`);
}

export async function createNews(formData) {
    try {
        const response = await fetch(`${PUBLIC_API_HOST}/api/news`, {
            method: "POST",
            credentials: "include",
            body: formData
        });

        const data = await response.json().catch(() => ({}));

        return {
            ok: response.ok,
            status: response.status,
            data
        };
    } catch (error) {
        console.error("Erreur création news :", error);

        return {
            ok: false,
            status: 500,
            data: {}
        };
    }
}

export async function updateNews(uuid, formData) {
    try {
        const response = await fetch(`${PUBLIC_API_HOST}/api/news/${uuid}`, {
            method: "PUT",
            credentials: "include",
            body: formData
        });

        const data = await response.json().catch(() => ({}));

        return {
            ok: response.ok,
            status: response.status,
            data
        };
    } catch (error) {
        console.error("Erreur modification news :", error);

        return {
            ok: false,
            status: 500,
            data: {}
        };
    }
}

export async function deleteNews(uuid) {
    try {
        const response = await fetch(`${PUBLIC_API_HOST}/api/news/${uuid}`, {
            method: "DELETE",
            credentials: "include"
        });

        const data = await response.json().catch(() => ({}));

        return {
            ok: response.ok,
            status: response.status,
            data
        };
    } catch (error) {
        console.error("Erreur suppression news :", error);

        return {
            ok: false,
            status: 500,
            data: {}
        };
    }
}