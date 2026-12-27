const API_HOST = process.env.API_HOST;
const PUBLIC_API_HOST = process.env.NEXT_PUBLIC_API_HOST;


// ======================================
// GET ALL ITEMS - SERVER
// ======================================

export async function getItems() {
    try {
        const response = await fetch(
            `${API_HOST}/api/items`,
            {
                cache: "no-store"
            }
        );

        if (!response.ok) {
            return {
                items: []
            };
        }

        return await response.json();

    } catch (error) {
        console.error(
            "Erreur récupération items :",
            error
        );

        return {
            items: []
        };
    }
}


// ======================================
// GET ITEMS BY CATEGORY - SERVER
// ======================================

export async function getItemsByCategory(category) {
    try {
        const response = await fetch(
            `${API_HOST}/api/items/byCategory/${encodeURIComponent(category)}`,
            {
                cache: "no-store"
            }
        );

        if (!response.ok) {
            return {
                items: []
            };
        }

        return await response.json();

    } catch (error) {
        console.error(
            "Erreur récupération catégorie :",
            error
        );

        return {
            items: []
        };
    }
}


// ======================================
// GET ONE ITEM BY UUID - SERVER
// ======================================

export async function getOneItem(uuid) {
    try {
        const response = await fetch(
            `${API_HOST}/api/items/${encodeURIComponent(uuid)}`,
            {
                cache: "no-store"
            }
        );

        if (!response.ok) {
            return {
                item: null
            };
        }

        return await response.json();

    } catch (error) {
        console.error(
            "Erreur récupération item :",
            error
        );

        return {
            item: null
        };
    }
}


// ======================================
// GET ONE ITEM BY SLUG - SERVER
// ======================================

export async function getItemBySlug(slug) {
    try {
        const response = await fetch(
            `${API_HOST}/api/items/bySlug/${encodeURIComponent(slug)}`,
            {
                cache: "no-store"
            }
        );

        if (!response.ok) {
            return {
                item: null
            };
        }

        return await response.json();

    } catch (error) {
        console.error(
            "Erreur récupération item par slug :",
            error
        );

        return {
            item: null
        };
    }
}


// ======================================
// SEARCH ITEMS - SERVER
// ======================================

export async function getItemsByResearch(query) {
    try {
        const response = await fetch(
            `${API_HOST}/api/items/bySearch/${encodeURIComponent(query)}`,
            {
                cache: "no-store"
            }
        );

        if (!response.ok) {
            return {
                items: []
            };
        }

        return await response.json();

    } catch (error) {
        console.error(
            "Erreur recherche items :",
            error
        );

        return {
            items: []
        };
    }
}


// ======================================
// CREATE ITEM - CLIENT
// ======================================

export async function createItem(data) {
    try {
        const response = await fetch(
            `${PUBLIC_API_HOST}/api/items`,
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        const result = await response
            .json()
            .catch(() => ({}));

        return {
            ok: response.ok,
            status: response.status,
            data: result
        };

    } catch (error) {
        console.error(
            "Erreur création item :",
            error
        );

        return {
            ok: false,
            status: 500,
            data: {
                error:
                    "Impossible de créer l'objet."
            }
        };
    }
}


// ======================================
// UPDATE ITEM - CLIENT
// ======================================

export async function updateItem(uuid, data) {
    try {
        const response = await fetch(
            `${PUBLIC_API_HOST}/api/items/${encodeURIComponent(uuid)}`,
            {
                method: "PUT",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        const result = await response
            .json()
            .catch(() => ({}));

        return {
            ok: response.ok,
            status: response.status,
            data: result
        };

    } catch (error) {
        console.error(
            "Erreur modification item :",
            error
        );

        return {
            ok: false,
            status: 500,
            data: {
                error:
                    "Impossible de modifier l'objet."
            }
        };
    }
}


// ======================================
// DELETE ITEM - CLIENT
// ======================================

export async function deleteItem(uuid) {
    try {
        const response = await fetch(
            `${PUBLIC_API_HOST}/api/items/${encodeURIComponent(uuid)}`,
            {
                method: "DELETE",
                credentials: "include"
            }
        );

        const result = await response
            .json()
            .catch(() => ({}));

        return {
            ok: response.ok,
            status: response.status,
            data: result
        };

    } catch (error) {
        console.error(
            "Erreur suppression item :",
            error
        );

        return {
            ok: false,
            status: 500,
            data: {
                error:
                    "Impossible de supprimer l'objet."
            }
        };
    }
}


// ======================================
// ADD ITEM IMAGE - CLIENT
// ======================================

export async function addImage(uuid, formData) {
    try {
        const response = await fetch(
            `${PUBLIC_API_HOST}/api/items/images/${uuid}`,
            {
                method: "POST",
                credentials: "include",
                body: formData
            }
        );

        const data = await response.json();

        return {
            ok: response.ok,
            status: response.status,
            data
        };

    } catch (error) {
        console.error(
            "ADD ITEM IMAGES ERROR :",
            error
        );

        return {
            ok: false,
            status: 500,
            data: {
                error:
                    "Impossible d'ajouter les images."
            }
        };
    }
}


// ======================================
// UPDATE ITEM IMAGE - CLIENT
// ======================================

export async function updateItemImage(imgUuid, formData) {
    try {
        const response = await fetch(
            `${PUBLIC_API_HOST}/api/items/images/${encodeURIComponent(imgUuid)}`,
            {
                method: "PUT",
                credentials: "include",
                body: formData
            }
        );

        const result = await response
            .json()
            .catch(() => ({}));

        return {
            ok: response.ok,
            status: response.status,
            data: result
        };

    } catch (error) {
        console.error(
            "Erreur modification image :",
            error
        );

        return {
            ok: false,
            status: 500,
            data: {
                error:
                    "Impossible de modifier l'image."
            }
        };
    }
}


// ======================================
// DELETE ITEM IMAGE - CLIENT
// ======================================

export async function deleteItemImg(imgUuid) {
    try {
        const response = await fetch(
            `${PUBLIC_API_HOST}/api/items/images/${encodeURIComponent(imgUuid)}`,
            {
                method: "DELETE",
                credentials: "include"
            }
        );

        const result = await response
            .json()
            .catch(() => ({}));

        return {
            ok: response.ok,
            status: response.status,
            data: result
        };

    } catch (error) {
        console.error(
            "Erreur suppression image :",
            error
        );

        return {
            ok: false,
            status: 500,
            data: {
                error:
                    "Impossible de supprimer l'image."
            }
        };
    }
}