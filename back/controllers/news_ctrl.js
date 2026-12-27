const pool = require("../connection/sqlConnection");
const { v4: uuidv4 } = require("uuid");
const fs = require("fs").promises;
const path = require("path");
const createSlug = require("../utils/createSlug");

const NEWS_UPLOAD_DIR = path.join(
    __dirname,
    "..",
    "uploads",
    "pictures",
    "news"
);

const THREADS_UPLOAD_DIR = path.join(
    __dirname,
    "..",
    "uploads",
    "pictures",
    "threads"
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

async function deleteFileIfExists(directory, filename) {
    if (!filename) return;

    try {
        await fs.unlink(path.join(directory, filename));
    } catch (err) {
        if (err.code !== "ENOENT") {
            console.error(
                `Erreur suppression fichier ${filename} :`,
                err
            );
        }
    }
}

async function attachThreadsAndImages(news) {
    if (!news.length) return [];

    const newsUuids = news.map(item => item.uuid);
    const newsPlaceholders = newsUuids.map(() => "?").join(",");

    const [threads] = await pool.execute(
        `SELECT *
        FROM threads
        WHERE news_uuid IN (${newsPlaceholders})
        ORDER BY id ASC`,
        newsUuids
    );

    let images = [];

    if (threads.length) {
        const threadUuids = threads.map(thread => thread.uuid);
        const threadPlaceholders = threadUuids.map(() => "?").join(",");

        const [threadImages] = await pool.execute(
            `SELECT *
            FROM threads_images
            WHERE thread_uuid IN (${threadPlaceholders})
            ORDER BY position ASC, id ASC`,
            threadUuids
        );

        images = threadImages;
    }

    const imagesByThread = {};

    images.forEach(image => {
        if (!imagesByThread[image.thread_uuid]) {
            imagesByThread[image.thread_uuid] = [];
        }

        imagesByThread[image.thread_uuid].push(image);
    });

    const threadsByNews = {};

    threads.forEach(thread => {
        thread.images = imagesByThread[thread.uuid] || [];

        if (!threadsByNews[thread.news_uuid]) {
            threadsByNews[thread.news_uuid] = [];
        }

        threadsByNews[thread.news_uuid].push(thread);
    });

    return news.map(item => ({
        ...item,
        threads: threadsByNews[item.uuid] || []
    }));
}


// =========================
// GET ALL NEWS
// =========================

exports.getNews = async (req, res) => {
    try {
        const [preNews] = await pool.execute(
            `SELECT *
            FROM news
            ORDER BY id ASC`
        );

        const news = await attachThreadsAndImages(preNews);

        return res.status(200).json({
            news
        });

    } catch (err) {
        console.error("GET NEWS ERROR :", err);

        return res.status(500).json({
            error: err.message || "Erreur lors de la récupération des actualités"
        });
    }
};


// =========================
// GET NEWS BY CATEGORY
// =========================

exports.getNewsByCategory = async (req, res) => {
    try {
        const { category } = req.params;

        if (!CATEGORIES.includes(category)) {
            return res.status(400).json({
                error: "Catégorie invalide"
            });
        }

        const [preNews] = await pool.execute(
            `SELECT *
            FROM news
            WHERE category = ?
            ORDER BY id ASC`,
            [category]
        );

        const news = await attachThreadsAndImages(preNews);

        return res.status(200).json({
            news
        });

    } catch (err) {
        console.error("GET NEWS BY CATEGORY ERROR :", err);

        return res.status(500).json({
            error: err.message || "Erreur lors de la récupération des actualités"
        });
    }
};


// =========================
// GET ONE NEWS
// =========================

exports.getOneNews = async (req, res) => {
    try {
        const { uuid } = req.params;

        const [preNews] = await pool.execute(
            `SELECT *
            FROM news
            WHERE uuid = ?`,
            [uuid]
        );

        if (!preNews.length) {
            return res.status(404).json({
                error: "Actualité introuvable"
            });
        }

        const news = await attachThreadsAndImages(preNews);

        return res.status(200).json({
            oneNews: news[0]
        });

    } catch (err) {
        console.error("GET ONE NEWS ERROR :", err);

        return res.status(500).json({
            error: err.message || "Erreur lors de la récupération de l'actualité"
        });
    }
};


// =========================
// GET NEWS BY SLUG
// =========================

exports.getNewsBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const [preNews] = await pool.execute(
            `SELECT *
            FROM news
            WHERE slug = ?`,
            [slug]
        );

        if (!preNews.length) {
            return res.status(404).json({
                error: "Actualité introuvable"
            });
        }

        const news = await attachThreadsAndImages(preNews);

        return res.status(200).json({
            oneNews: news[0]
        });

    } catch (err) {
        console.error("GET NEWS BY SLUG ERROR :", err);

        return res.status(500).json({
            error: err.message || "Erreur lors de la récupération de l'actualité"
        });
    }
};


// =========================
// CREATE NEWS
// =========================

exports.createNews = async (req, res) => {
    try {
        const titre = req.body.titre?.trim();
        const category = req.body.category?.trim();
        const description = req.body.description?.trim();
        const fileName = req.file?.filename;

        if (!titre || !category || !description) {
            await deleteFileIfExists(
                NEWS_UPLOAD_DIR,
                fileName
            );

            return res.status(400).json({
                error: "Veuillez remplir tous les champs"
            });
        }

        if (!CATEGORIES.includes(category)) {
            await deleteFileIfExists(
                NEWS_UPLOAD_DIR,
                fileName
            );

            return res.status(400).json({
                error: "Catégorie invalide"
            });
        }

        if (!fileName) {
            return res.status(400).json({
                error: "Image obligatoire"
            });
        }

        const uuid = uuidv4();
        const slug = createSlug(titre, uuid);

        await pool.execute(
            `INSERT INTO news (
                uuid,
                titre,
                slug,
                category,
                description,
                img_url
            )
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                uuid,
                titre,
                slug,
                category,
                description,
                fileName
            ]
        );

        return res.status(201).json({
            msg: "Actualité créée",
            uuid,
            slug
        });

    } catch (err) {
        await deleteFileIfExists(
            NEWS_UPLOAD_DIR,
            req.file?.filename
        );

        console.error("CREATE NEWS ERROR :", err);

        return res.status(500).json({
            error:
                err.message ||
                err.sqlMessage ||
                "Erreur lors de la création de l'actualité",
            code: err.code || null
        });
    }
};


// =========================
// UPDATE NEWS
// =========================

exports.updateNews = async (req, res) => {
    const newFileName = req.file?.filename;

    try {
        const { uuid } = req.params;

        const [news] = await pool.execute(
            `SELECT *
            FROM news
            WHERE uuid = ?`,
            [uuid]
        );

        if (!news.length) {
            await deleteFileIfExists(
                NEWS_UPLOAD_DIR,
                newFileName
            );

            return res.status(404).json({
                error: "Actualité introuvable"
            });
        }

        const currentNews = news[0];

        // Le slug est conservé même si le titre de l’article change.
        const titre = req.body.titre?.trim();
        const category = req.body.category?.trim();
        const description = req.body.description?.trim();

        if (!titre || !category || !description) {
            await deleteFileIfExists(
                NEWS_UPLOAD_DIR,
                newFileName
            );

            return res.status(400).json({
                error: "Veuillez remplir tous les champs"
            });
        }

        if (!CATEGORIES.includes(category)) {
            await deleteFileIfExists(
                NEWS_UPLOAD_DIR,
                newFileName
            );

            return res.status(400).json({
                error: "Catégorie invalide"
            });
        }

        if (newFileName) {
            await pool.execute(
                `UPDATE news
                SET
                    titre = ?,
                    category = ?,
                    description = ?,
                    img_url = ?
                WHERE uuid = ?`,
                [
                    titre,
                    category,
                    description,
                    newFileName,
                    uuid
                ]
            );

            await deleteFileIfExists(
                NEWS_UPLOAD_DIR,
                currentNews.img_url
            );

        } else {
            await pool.execute(
                `UPDATE news
                SET
                    titre = ?,
                    category = ?,
                    description = ?
                WHERE uuid = ?`,
                [
                    titre,
                    category,
                    description,
                    uuid
                ]
            );
        }

        return res.status(200).json({
            msg: "Actualité modifiée",
            uuid,
            slug: currentNews.slug
        });

    } catch (err) {
        await deleteFileIfExists(
            NEWS_UPLOAD_DIR,
            newFileName
        );

        console.error("UPDATE NEWS ERROR :", err);

        return res.status(500).json({
            error:
                err.message ||
                err.sqlMessage ||
                "Erreur lors de la modification de l'actualité"
        });
    }
};


// =========================
// DELETE NEWS
// =========================

exports.deleteNews = async (req, res) => {
    try {
        const { uuid } = req.params;

        const [news] = await pool.execute(
            `SELECT *
            FROM news
            WHERE uuid = ?`,
            [uuid]
        );

        if (!news.length) {
            return res.status(404).json({
                error: "Actualité introuvable"
            });
        }

        const currentNews = news[0];

        /*
         * On récupère les images des chapitres AVANT
         * de supprimer la news, car ON DELETE CASCADE
         * supprimera ensuite threads et threads_images.
         */

        const [threads] = await pool.execute(
            `SELECT uuid
            FROM threads
            WHERE news_uuid = ?`,
            [uuid]
        );

        let threadImages = [];

        if (threads.length) {
            const threadUuids = threads.map(
                thread => thread.uuid
            );

            const placeholders = threadUuids
                .map(() => "?")
                .join(",");

            const [images] = await pool.execute(
                `SELECT img_url
                FROM threads_images
                WHERE thread_uuid IN (${placeholders})`,
                threadUuids
            );

            threadImages = images;
        }

        /*
         * Suppression BDD en premier.
         *
         * Avec les FK ON DELETE CASCADE :
         *
         * news
         *   ↓
         * threads
         *   ↓
         * threads_images
         */

        await pool.execute(
            `DELETE FROM news
            WHERE uuid = ?`,
            [uuid]
        );

        /*
         * Une fois la suppression SQL réussie,
         * on supprime les fichiers physiques.
         */

        await Promise.all([
            deleteFileIfExists(
                NEWS_UPLOAD_DIR,
                currentNews.img_url
            ),

            ...threadImages.map(image =>
                deleteFileIfExists(
                    THREADS_UPLOAD_DIR,
                    image.img_url
                )
            )
        ]);

        return res.status(200).json({
            msg: "Actualité supprimée"
        });

    } catch (err) {
        console.error("DELETE NEWS ERROR :", err);

        return res.status(500).json({
            error:
                err.message ||
                err.sqlMessage ||
                "Erreur lors de la suppression de l'actualité"
        });
    }
};