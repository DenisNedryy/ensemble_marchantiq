const HOST = process.env.NEXT_PUBLIC_API_HOST;

async function request(url, options = {}) {
    try {
        const response = await fetch(`${HOST}${url}`, {
            credentials: "include",
            ...options
        });

        const data = await response.json().catch(() => ({}));

        return {
            ok: response.ok,
            status: response.status,
            data
        };
    } catch (error) {
        console.error("Erreur threads :", error);

        return {
            ok: false,
            status: 500,
            data: {}
        };
    }
}

export function createThread(newsUuid, data) {
    return request(`/api/threads/${newsUuid}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
}

export function updateThread(threadUuid, data) {
    return request(`/api/threads/updateThread/${threadUuid}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
}

export function deleteThread(threadUuid) {
    return request(`/api/threads/deleteThread/${threadUuid}`, {
        method: "DELETE"
    });
}

export function addThreadImage(threadUuid, formData) {
    return request(`/api/threads/addImg/${threadUuid}`, {
        method: "POST",
        body: formData
    });
}

export function updateThreadImage(imageUuid, formData) {
    return request(`/api/threads/updateThreadImg/${imageUuid}`, {
        method: "PUT",
        body: formData
    });
}

export function deleteThreadImage(imageUuid) {
    return request(`/api/threads/deleteThreadImg/${imageUuid}`, {
        method: "DELETE"
    });
}