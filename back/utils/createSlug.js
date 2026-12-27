function createSlug(name, uuid) {
    const cleanName = name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

    return `${cleanName}-${uuid.slice(0, 8)}`;
}

module.exports = createSlug;