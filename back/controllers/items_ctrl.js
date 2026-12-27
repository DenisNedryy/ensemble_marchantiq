const pool = require("../connection/sqlConnection");
const { v4: uuidv4 } = require("uuid");
const fs = require("fs").promises;
const path = require("path");

const ITEMS_UPLOAD_DIR = path.join(
    __dirname,
    "..",
    "uploads",
    "pictures",
    "items"
);

const CATEGORIES = [
    "mobilier",
    "bibelot",
    "militaria",
    "livre",
    "numismatique",
    "tableau",
    "carte-postale",
    "divers"
];

function nullable(value) {
    if (value === undefined || value === null || value === "") return null;
    return value;
}

function booleanToInt(value) {
    return value === true ||
        value === 1 ||
        value === "1" ||
        value === "true"
        ? 1
        : 0;
}

function createSlug(name, uuid) {
    const cleanName = name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

    return `${cleanName}-${uuid.slice(0, 8)}`;
}

async function deleteFileIfExists(filename) {
    if (!filename) return;

    try {
        await fs.unlink(
            path.join(ITEMS_UPLOAD_DIR, filename)
        );
    } catch (err) {
        if (err.code !== "ENOENT") {
            console.error(
                `Erreur suppression image ${filename} :`,
                err
            );
        }
    }
}

async function attachImages(items) {
    if (!items.length) return [];

    const itemIds = items.map(item => item.id);
    const placeholders = itemIds
        .map(() => "?")
        .join(",");

    const [images] = await pool.execute(
        `SELECT *
        FROM items_images
        WHERE item_id IN (${placeholders})
        ORDER BY position ASC, id ASC`,
        itemIds
    );

    const imagesByItem = {};

    images.forEach(image => {
        if (!imagesByItem[image.item_id]) {
            imagesByItem[image.item_id] = [];
        }

        imagesByItem[image.item_id].push(image);
    });

    return items.map(item => {
        const itemImages =
            imagesByItem[item.id] || [];

        return {
            ...item,

            /*
             * Compatibilité avec les composants existants :
             * certaines pages utilisent img_url,
             * d'autres utilisent images.
             */
            img_url: itemImages,
            images: itemImages
        };
    });
}

async function getOwnedItem(uuid, userId) {
    const [items] = await pool.execute(
        `SELECT *
        FROM items
        WHERE uuid = ?
        AND user_id = ?`,
        [uuid, userId]
    );

    return items[0] || null;
}


// ==============================
// GET ALL ITEMS
// ==============================

exports.getItems = async (req, res) => {
    try {
        const [items] = await pool.execute(
            `SELECT *
            FROM items
            ORDER BY id DESC`
        );

        const itemsWithImages =
            await attachImages(items);

        return res.status(200).json({
            items: itemsWithImages
        });

    } catch (err) {
        console.error("GET ITEMS ERROR :", err);

        return res.status(500).json({
            error:
                err.message ||
                "Erreur lors de la récupération des objets"
        });
    }
};


// ==============================
// GET ITEMS BY CATEGORY
// ==============================

exports.getItemsByCategory = async (req, res) => {
    try {
        const { category } = req.params;

        if (!CATEGORIES.includes(category)) {
            return res.status(400).json({
                error: "Catégorie invalide"
            });
        }

        const [items] = await pool.execute(
            `SELECT *
            FROM items
            WHERE category = ?
            ORDER BY id DESC`,
            [category]
        );

        const itemsWithImages =
            await attachImages(items);

        return res.status(200).json({
            items: itemsWithImages
        });

    } catch (err) {
        console.error(
            "GET ITEMS BY CATEGORY ERROR :",
            err
        );

        return res.status(500).json({
            error:
                err.message ||
                "Erreur lors de la récupération des objets"
        });
    }
};


// ==============================
// GET ONE ITEM BY UUID
// ==============================

exports.getOneItem = async (req, res) => {
    try {
        const { uuid } = req.params;

        const [items] = await pool.execute(
            `SELECT *
            FROM items
            WHERE uuid = ?`,
            [uuid]
        );

        if (!items.length) {
            return res.status(404).json({
                error: "Objet introuvable"
            });
        }

        const itemsWithImages =
            await attachImages(items);

        return res.status(200).json({
            item: itemsWithImages[0]
        });

    } catch (err) {
        console.error(
            "GET ONE ITEM ERROR :",
            err
        );

        return res.status(500).json({
            error:
                err.message ||
                "Erreur lors de la récupération de l'objet"
        });
    }
};


// ==============================
// GET ONE ITEM BY SLUG
// ==============================

exports.getOneItemBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const [items] = await pool.execute(
            `SELECT *
            FROM items
            WHERE slug = ?`,
            [slug]
        );

        if (!items.length) {
            return res.status(404).json({
                error: "Objet introuvable"
            });
        }

        const itemsWithImages =
            await attachImages(items);

        return res.status(200).json({
            item: itemsWithImages[0]
        });

    } catch (err) {
        console.error(
            "GET ITEM BY SLUG ERROR :",
            err
        );

        return res.status(500).json({
            error:
                err.message ||
                "Erreur lors de la récupération de l'objet"
        });
    }
};


// ==============================
// SEARCH ITEMS
// ==============================

exports.getItemsByResearch = async (req, res) => {
    try {
        const searchedValue =
            req.params.searchedValue?.trim();

        if (!searchedValue) {
            return res.status(200).json({
                items: []
            });
        }

        const search = `%${searchedValue}%`;

        const [items] = await pool.execute(
            `SELECT *
            FROM items
            WHERE uuid LIKE ?
            OR slug LIKE ?
            OR name LIKE ?
            OR category LIKE ?
            OR artist LIKE ?
            OR description LIKE ?
            ORDER BY id DESC`,
            [
                search,
                search,
                search,
                search,
                search,
                search
            ]
        );

        const itemsWithImages =
            await attachImages(items);

        return res.status(200).json({
            items: itemsWithImages
        });

    } catch (err) {
        console.error(
            "SEARCH ITEMS ERROR :",
            err
        );

        return res.status(500).json({
            error:
                err.message ||
                "Erreur lors de la recherche"
        });
    }
};


// ==============================
// CREATE ITEM
// ==============================

exports.createItem = async (req, res) => {
    try {
        const {
            uuid: frontUuid,
            name,
            price,
            artist,
            state,
            matiere,
            longeur,
            largeur,
            hauteur,
            diam,
            profondeur,
            style,
            epoque,
            year,
            category,
            description,
            isNew
        } = req.body;

        const cleanName = name?.trim();

        if (
            !cleanName ||
            price === undefined ||
            price === null ||
            price === "" ||
            !category
        ) {
            return res.status(400).json({
                error:
                    "name, price et category sont obligatoires"
            });
        }

        if (!CATEGORIES.includes(category)) {
            return res.status(400).json({
                error: "Catégorie invalide"
            });
        }

        /*
         * Compatible avec ton ancien front qui génère
         * déjà parfois l'UUID.
         */
        const uuid =
            frontUuid || uuidv4();

        const slug =
            createSlug(cleanName, uuid);

        const itemData = {
            uuid,
            user_id: req.auth.userId,
            name: cleanName,
            slug,
            price,
            artist: nullable(artist),
            state: nullable(state),
            matiere: nullable(matiere),
            longeur: nullable(longeur),
            largeur: nullable(largeur),
            hauteur: nullable(hauteur),
            diam: nullable(diam),
            profondeur: nullable(profondeur),
            style: nullable(style),
            epoque: nullable(epoque),
            year: nullable(year),
            category,
            description: nullable(description),
            isNew: booleanToInt(isNew)
        };

        const columns =
            Object.keys(itemData);

        const values =
            Object.values(itemData);

        const placeholders = columns
            .map(() => "?")
            .join(", ");

        await pool.execute(
            `INSERT INTO items
            (${columns.join(", ")})
            VALUES (${placeholders})`,
            values
        );

        return res.status(201).json({
            msg: "Objet créé",
            uuid,
            slug,
            category
        });

    } catch (err) {
        console.error(
            "CREATE ITEM ERROR :",
            err
        );

        return res.status(500).json({
            error:
                err.message ||
                err.sqlMessage ||
                "Erreur lors de la création de l'objet",
            code: err.code || null
        });
    }
};


// ==============================
// ADD IMAGE
// ==============================

// ==============================
// ADD IMAGES
// ==============================

exports.addImage = async (req, res) => {
    const files = req.files || [];

    try {
        const itemUuid =
            req.params.uuid;

        /*
         * Vérification des fichiers
         */
        if (!files.length) {
            return res.status(400).json({
                error: "Au moins une image est obligatoire"
            });
        }


        /*
         * Vérification de l'objet
         * et du propriétaire
         */
        const item = await getOwnedItem(
            itemUuid,
            req.auth.userId
        );

        if (!item) {

            /*
             * Multer a déjà enregistré
             * les fichiers sur le disque.
             *
             * On les supprime si l'objet
             * n'existe pas ou n'appartient
             * pas à l'utilisateur.
             */
            await Promise.all(
                files.map(file =>
                    deleteFileIfExists(
                        file.filename
                    )
                )
            );

            return res.status(404).json({
                error: "Objet introuvable"
            });
        }


        /*
         * On cherche la dernière position
         * utilisée pour cet objet.
         */
        const [positions] =
            await pool.execute(
                `
                    SELECT
                        COALESCE(MAX(position), -1)
                        AS maxPosition
                    FROM items_images
                    WHERE item_id = ?
                `,
                [item.id]
            );

        const firstPosition =
            Number(
                positions[0]?.maxPosition ?? -1
            ) + 1;


        /*
         * Préparation des lignes SQL.
         *
         * Exemple avec 3 images :
         *
         * (?, ?, ?, ?),
         * (?, ?, ?, ?),
         * (?, ?, ?, ?)
         */
        const placeholders =
            files
                .map(
                    () => "(?, ?, ?, ?)"
                )
                .join(", ");


        const values = [];

        const insertedImages =
            files.map((file, index) => {

                const imageUuid =
                    uuidv4();

                const position =
                    firstPosition + index;

                values.push(
                    imageUuid,
                    item.id,
                    file.filename,
                    position
                );

                return {
                    uuid: imageUuid,
                    img_url: file.filename,
                    position
                };
            });


        /*
         * Une seule requête SQL
         * pour toutes les images.
         */
        await pool.execute(
            `
                INSERT INTO items_images
                (
                    uuid,
                    item_id,
                    img_url,
                    position
                )
                VALUES ${placeholders}
            `,
            values
        );


        return res.status(201).json({
            msg:
                files.length === 1
                    ? "Image ajoutée"
                    : `${files.length} images ajoutées`,

            images:
                insertedImages
        });

    } catch (err) {

        /*
         * Si l'insertion SQL échoue,
         * on supprime toutes les images
         * que Multer venait d'enregistrer.
         */
        await Promise.all(
            files.map(file =>
                deleteFileIfExists(
                    file.filename
                )
            )
        );

        console.error(
            "ADD ITEM IMAGES ERROR :",
            err
        );

        return res.status(500).json({
            error:
                err.message ||
                "Erreur lors de l'ajout des images"
        });
    }
};


// ==============================
// UPDATE ITEM
// ==============================

exports.updateItem = async (req, res) => {
    try {
        const { uuid } =
            req.params;

        const item = await getOwnedItem(
            uuid,
            req.auth.userId
        );

        if (!item) {
            return res.status(404).json({
                error: "Objet introuvable"
            });
        }

        const {
            name,
            price,
            artist,
            state,
            matiere,
            longeur,
            largeur,
            hauteur,
            diam,
            profondeur,
            style,
            epoque,
            year,
            category,
            description,
            isNew
        } = req.body;

        const cleanName =
            name?.trim();

        if (
            !cleanName ||
            price === undefined ||
            price === null ||
            price === "" ||
            !category
        ) {
            return res.status(400).json({
                error:
                    "name, price et category sont obligatoires"
            });
        }

        if (!CATEGORIES.includes(category)) {
            return res.status(400).json({
                error: "Catégorie invalide"
            });
        }

        /*
         * IMPORTANT :
         * on ne modifie PAS le slug.
         *
         * Même si le nom change, l'ancienne URL
         * continue de fonctionner.
         */
        await pool.execute(
            `UPDATE items
            SET
                name = ?,
                price = ?,
                artist = ?,
                state = ?,
                matiere = ?,
                longeur = ?,
                largeur = ?,
                hauteur = ?,
                diam = ?,
                profondeur = ?,
                style = ?,
                epoque = ?,
                year = ?,
                category = ?,
                description = ?,
                isNew = ?
            WHERE uuid = ?
            AND user_id = ?`,
            [
                cleanName,
                price,
                nullable(artist),
                nullable(state),
                nullable(matiere),
                nullable(longeur),
                nullable(largeur),
                nullable(hauteur),
                nullable(diam),
                nullable(profondeur),
                nullable(style),
                nullable(epoque),
                nullable(year),
                category,
                nullable(description),
                booleanToInt(isNew),
                uuid,
                req.auth.userId
            ]
        );

        return res.status(200).json({
            msg: "Objet modifié",
            uuid,
            slug: item.slug,
            category
        });

    } catch (err) {
        console.error(
            "UPDATE ITEM ERROR :",
            err
        );

        return res.status(500).json({
            error:
                err.message ||
                err.sqlMessage ||
                "Erreur lors de la modification de l'objet"
        });
    }
};


// ==============================
// UPDATE ITEM IMAGE
// ==============================

exports.updateItemImage = async (req, res) => {
    const newFileName =
        req.file?.filename;

    try {
        const { imgUuid } =
            req.params;

        const [images] = await pool.execute(
            `SELECT ii.*
            FROM items_images ii
            INNER JOIN items i
                ON i.id = ii.item_id
            WHERE ii.uuid = ?
            AND i.user_id = ?`,
            [
                imgUuid,
                req.auth.userId
            ]
        );

        if (!images.length) {
            await deleteFileIfExists(
                newFileName
            );

            return res.status(404).json({
                error: "Image introuvable"
            });
        }

        if (!newFileName) {
            return res.status(400).json({
                error: "Nouvelle image obligatoire"
            });
        }

        const oldImage =
            images[0];

        /*
         * On met d'abord à jour la BDD.
         * Ensuite seulement on supprime l'ancien fichier.
         */
        await pool.execute(
            `UPDATE items_images
            SET img_url = ?
            WHERE uuid = ?`,
            [
                newFileName,
                imgUuid
            ]
        );

        await deleteFileIfExists(
            oldImage.img_url
        );

        return res.status(200).json({
            msg: "Image modifiée"
        });

    } catch (err) {
        await deleteFileIfExists(
            newFileName
        );

        console.error(
            "UPDATE ITEM IMAGE ERROR :",
            err
        );

        return res.status(500).json({
            error:
                err.message ||
                "Erreur lors de la modification de l'image"
        });
    }
};


// ==============================
// DELETE ITEM
// ==============================

exports.deleteItem = async (req, res) => {
    try {
        const { uuid } =
            req.params;

        const item = await getOwnedItem(
            uuid,
            req.auth.userId
        );

        if (!item) {
            return res.status(404).json({
                error: "Objet introuvable"
            });
        }

        const [images] =
            await pool.execute(
                `SELECT img_url
                FROM items_images
                WHERE item_id = ?`,
                [item.id]
            );

        /*
         * Suppression SQL.
         * items_images doit être lié avec ON DELETE CASCADE.
         */
        await pool.execute(
            `DELETE FROM items
            WHERE uuid = ?
            AND user_id = ?`,
            [
                uuid,
                req.auth.userId
            ]
        );

        /*
         * Une fois la BDD supprimée,
         * suppression des fichiers physiques.
         */
        await Promise.all(
            images.map(image =>
                deleteFileIfExists(
                    image.img_url
                )
            )
        );

        return res.status(200).json({
            msg: "Objet supprimé"
        });

    } catch (err) {
        console.error(
            "DELETE ITEM ERROR :",
            err
        );

        return res.status(500).json({
            error:
                err.message ||
                err.sqlMessage ||
                "Erreur lors de la suppression de l'objet"
        });
    }
};


// ==============================
// DELETE ITEM IMAGE
// ==============================

exports.deleteItemImg = async (req, res) => {
    try {
        const { imgUuid } =
            req.params;

        const [images] = await pool.execute(
            `SELECT ii.*
            FROM items_images ii
            INNER JOIN items i
                ON i.id = ii.item_id
            WHERE ii.uuid = ?
            AND i.user_id = ?`,
            [
                imgUuid,
                req.auth.userId
            ]
        );

        if (!images.length) {
            return res.status(404).json({
                error: "Image introuvable"
            });
        }

        const image =
            images[0];

        await pool.execute(
            `DELETE FROM items_images
            WHERE uuid = ?`,
            [imgUuid]
        );

        await deleteFileIfExists(
            image.img_url
        );

        return res.status(200).json({
            msg: "Image supprimée"
        });

    } catch (err) {
        console.error(
            "DELETE ITEM IMAGE ERROR :",
            err
        );

        return res.status(500).json({
            error:
                err.message ||
                "Erreur lors de la suppression de l'image"
        });
    }
};