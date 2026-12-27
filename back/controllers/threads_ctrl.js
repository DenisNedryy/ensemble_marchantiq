const pool = require("../connection/sqlConnection");
const { v4: uuidv4 } = require("uuid");
const fs = require("fs").promises;
const path = require("path");

const THREADS_UPLOAD_DIR = path.join(
    __dirname,
    "..",
    "uploads",
    "pictures",
    "threads"
);

async function deleteFileIfExists(filename) {
    if (!filename) return;

    try {
        await fs.unlink(
            path.join(THREADS_UPLOAD_DIR, filename)
        );
    } catch (err) {
        if (err.code !== "ENOENT") {
            console.error(
                "Erreur suppression fichier :",
                err
            );
        }
    }
}

// GET /api/threads/:news_uuid
exports.getThreadsByNews = async (req, res) => {
    try {
        const { news_uuid } = req.params;

        const [threads] = await pool.execute(
            `SELECT *
            FROM threads
            WHERE news_uuid = ?`,
            [news_uuid]
        );

        return res.status(200).json({
            threads
        });

    } catch (err) {
        console.error(
            "GET THREADS ERROR :",
            err
        );

        return res.status(500).json({
            error: err.message
        });
    }
};

// GET /api/threads/oneThread/:threads_uuid
exports.getOneThread = async (req, res) => {
    try {
        const { threads_uuid } = req.params;

        const [threads] = await pool.execute(
            `SELECT *
            FROM threads
            WHERE uuid = ?`,
            [threads_uuid]
        );

        if (threads.length === 0) {
            return res.status(404).json({
                error: "Thread introuvable"
            });
        }

        const thread = threads[0];

        const [images] = await pool.execute(
            `SELECT *
            FROM threads_images
            WHERE thread_uuid = ?
            ORDER BY position ASC, id ASC`,
            [threads_uuid]
        );

        thread.images = images;

        return res.status(200).json({
            thread
        });

    } catch (err) {
        console.error(
            "GET THREAD ERROR :",
            err
        );

        return res.status(500).json({
            error: err.message
        });
    }
};

// POST /api/threads/:news_uuid
exports.createThreads = async (req, res) => {
    try {
        const { news_uuid } = req.params;

        const sous_titre =
            req.body.sous_titre?.trim();

        const description =
            req.body.description?.trim();

        if (!sous_titre || !description) {
            return res.status(400).json({
                error:
                    "Sous-titre et description obligatoires"
            });
        }

        const [news] = await pool.execute(
            `SELECT uuid
            FROM news
            WHERE uuid = ?`,
            [news_uuid]
        );

        if (news.length === 0) {
            return res.status(404).json({
                error: "Actualité introuvable"
            });
        }

        const uuid = uuidv4();

        await pool.execute(
            `INSERT INTO threads
            (
                uuid,
                news_uuid,
                sous_titre,
                description
            )
            VALUES (?, ?, ?, ?)`,
            [
                uuid,
                news_uuid,
                sous_titre,
                description
            ]
        );

        return res.status(201).json({
            msg: "Chapitre ajouté",
            uuid
        });

    } catch (err) {
        console.error(
            "CREATE THREAD ERROR :",
            err
        );

        return res.status(500).json({
            error: err.message
        });
    }
};

// PUT /api/threads/updateThread/:threads_uuid
exports.updateThreads = async (req, res) => {
    try {
        const { threads_uuid } = req.params;

        const [threads] = await pool.execute(
            `SELECT uuid
            FROM threads
            WHERE uuid = ?`,
            [threads_uuid]
        );

        if (threads.length === 0) {
            return res.status(404).json({
                error: "Thread introuvable"
            });
        }

        const data = {};

        if (req.body.sous_titre !== undefined) {
            data.sous_titre =
                req.body.sous_titre.trim();
        }

        if (req.body.description !== undefined) {
            data.description =
                req.body.description.trim();
        }

        const keys = Object.keys(data);

        if (keys.length === 0) {
            return res.status(400).json({
                error:
                    "Aucune modification envoyée"
            });
        }

        if (
            data.sous_titre !== undefined &&
            !data.sous_titre
        ) {
            return res.status(400).json({
                error:
                    "Le sous-titre est obligatoire"
            });
        }

        if (
            data.description !== undefined &&
            !data.description
        ) {
            return res.status(400).json({
                error:
                    "La description est obligatoire"
            });
        }

        const placeholder = keys
            .map(key => `${key} = ?`)
            .join(", ");

        const values = keys.map(
            key => data[key]
        );

        values.push(threads_uuid);

        await pool.execute(
            `UPDATE threads
            SET ${placeholder}
            WHERE uuid = ?`,
            values
        );

        return res.status(200).json({
            msg: "Chapitre modifié"
        });

    } catch (err) {
        console.error(
            "UPDATE THREAD ERROR :",
            err
        );

        return res.status(500).json({
            error: err.message
        });
    }
};

// DELETE /api/threads/deleteThread/:threads_uuid
exports.deleteThreads = async (req, res) => {
    try {
        const { threads_uuid } = req.params;

        const [threads] = await pool.execute(
            `SELECT uuid
            FROM threads
            WHERE uuid = ?`,
            [threads_uuid]
        );

        if (threads.length === 0) {
            return res.status(404).json({
                error: "Thread introuvable"
            });
        }

        const [images] = await pool.execute(
            `SELECT img_url
            FROM threads_images
            WHERE thread_uuid = ?`,
            [threads_uuid]
        );

        await pool.execute(
            `DELETE FROM threads
            WHERE uuid = ?`,
            [threads_uuid]
        );

        await Promise.all(
            images.map(image =>
                deleteFileIfExists(
                    image.img_url
                )
            )
        );

        return res.status(200).json({
            msg: "Chapitre supprimé"
        });

    } catch (err) {
        console.error(
            "DELETE THREAD ERROR :",
            err
        );

        return res.status(500).json({
            error: err.message
        });
    }
};

// POST /api/threads/addImg/:threads_uuid
exports.createThreadImg = async (req, res) => {
    try {
        const { threads_uuid } = req.params;

        const [threads] = await pool.execute(
            `SELECT uuid
            FROM threads
            WHERE uuid = ?`,
            [threads_uuid]
        );

        if (threads.length === 0) {
            await deleteFileIfExists(
                req.file?.filename
            );

            return res.status(404).json({
                error: "Thread introuvable"
            });
        }

        const fileName =
            req.file?.filename;

        if (!fileName) {
            return res.status(400).json({
                error: "Image obligatoire"
            });
        }

        const commentaire =
            req.body.commentaire?.trim() || "";

        const uuid = uuidv4();

        await pool.execute(
            `INSERT INTO threads_images
            (
                uuid,
                thread_uuid,
                img_url,
                commentaire
            )
            VALUES (?, ?, ?, ?)`,
            [
                uuid,
                threads_uuid,
                fileName,
                commentaire
            ]
        );

        return res.status(201).json({
            msg: "Image ajoutée",
            uuid
        });

    } catch (err) {
        await deleteFileIfExists(
            req.file?.filename
        );

        console.error(
            "CREATE THREAD IMAGE ERROR :",
            err
        );

        return res.status(500).json({
            error: err.message
        });
    }
};

// PUT /api/threads/updateThreadImg/:threadsImg_uuid
exports.updateThreadImg = async (req, res) => {
    try {
        const { threadsImg_uuid } =
            req.params;

        const [images] = await pool.execute(
            `SELECT *
            FROM threads_images
            WHERE uuid = ?`,
            [threadsImg_uuid]
        );

        if (images.length === 0) {
            await deleteFileIfExists(
                req.file?.filename
            );

            return res.status(404).json({
                error: "Image introuvable"
            });
        }

        const oldImage = images[0];

        const data = {};

        if (req.file?.filename) {
            data.img_url =
                req.file.filename;
        }

        if (
            req.body.commentaire !== undefined
        ) {
            data.commentaire =
                req.body.commentaire.trim();
        }

        const keys = Object.keys(data);

        if (keys.length === 0) {
            return res.status(400).json({
                error:
                    "Aucune modification envoyée"
            });
        }

        const placeholder = keys
            .map(key => `${key} = ?`)
            .join(", ");

        const values = keys.map(
            key => data[key]
        );

        values.push(threadsImg_uuid);

        await pool.execute(
            `UPDATE threads_images
            SET ${placeholder}
            WHERE uuid = ?`,
            values
        );

        if (req.file?.filename) {
            await deleteFileIfExists(
                oldImage.img_url
            );
        }

        return res.status(200).json({
            msg: "Image modifiée"
        });

    } catch (err) {
        await deleteFileIfExists(
            req.file?.filename
        );

        console.error(
            "UPDATE THREAD IMAGE ERROR :",
            err
        );

        return res.status(500).json({
            error: err.message
        });
    }
};

// DELETE /api/threads/deleteThreadImg/:threadsImg_uuid
exports.deleteThreadImg = async (req, res) => {
    try {
        const { threadsImg_uuid } =
            req.params;

        const [images] = await pool.execute(
            `SELECT *
            FROM threads_images
            WHERE uuid = ?`,
            [threadsImg_uuid]
        );

        if (images.length === 0) {
            return res.status(404).json({
                error: "Image introuvable"
            });
        }

        const image = images[0];

        await pool.execute(
            `DELETE FROM threads_images
            WHERE uuid = ?`,
            [threadsImg_uuid]
        );

        await deleteFileIfExists(
            image.img_url
        );

        return res.status(200).json({
            msg: "Image supprimée"
        });

    } catch (err) {
        console.error(
            "DELETE THREAD IMAGE ERROR :",
            err
        );

        return res.status(500).json({
            error: err.message
        });
    }
};