const multer = require("multer");
const path = require("path");

const MIME_TYPES = {
    "image/jpg": "jpg",
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp"
};


/*
 * =========================
 * ITEMS
 * =========================
 */

const itemsStorage = multer.diskStorage({

    destination: (req, file, callback) => {
        callback(
            null,
            "uploads/pictures/items"
        );
    },

    filename: (req, file, callback) => {
        const fileInfo =
            path.parse(file.originalname);

        const name =
            fileInfo.name
                .split(" ")
                .join("_");

        const extension =
            MIME_TYPES[file.mimetype];

        if (!extension) {
            return callback(
                new Error(
                    "Type de fichier invalide."
                )
            );
        }

        const uniqueSuffix =
            `${Date.now()}-${Math.round(
                Math.random() * 1E9
            )}`;

        callback(
            null,
            `${name}_${uniqueSuffix}.${extension}`
        );
    }

});


const itemUpload = multer({
    storage: itemsStorage,

    limits: {
        fileSize:
            20 * 1024 * 1024
    }
});


/*
 * Une seule image
 *
 * Utilisé notamment pour modifier
 * une image existante.
 */
const uploadItemImage =
    itemUpload.single(
        "img_url"
    );


/*
 * Plusieurs images
 *
 * Utilisé lors de l'ajout des images
 * d'un nouvel objet.
 *
 * Maximum : 20 images.
 */
const uploadItemImages =
    itemUpload.array(
        "img_url",
        20
    );


/*
 * Alias temporaire pour ne pas casser
 * les routes existantes pendant
 * la migration.
 */
const uploadItems =
    uploadItemImage;


/*
 * =========================
 * NEWS
 * =========================
 */

const newsStorage = multer.diskStorage({

    destination: (req, file, callback) => {
        callback(
            null,
            "uploads/pictures/news"
        );
    },

    filename: (req, file, callback) => {
        const fileInfo =
            path.parse(file.originalname);

        const name =
            fileInfo.name
                .split(" ")
                .join("_");

        const extension =
            MIME_TYPES[file.mimetype];

        if (!extension) {
            return callback(
                new Error(
                    "Type de fichier invalide."
                )
            );
        }

        const uniqueSuffix =
            `${Date.now()}-${Math.round(
                Math.random() * 1E9
            )}`;

        callback(
            null,
            `${name}_${uniqueSuffix}.${extension}`
        );
    }

});


const uploadNews =
    multer({
        storage: newsStorage
    }).single(
        "img_url"
    );


/*
 * =========================
 * THREADS
 * =========================
 */

const threadsStorage = multer.diskStorage({

    destination: (req, file, callback) => {
        callback(
            null,
            "uploads/pictures/threads"
        );
    },

    filename: (req, file, callback) => {
        const fileInfo =
            path.parse(file.originalname);

        const name =
            fileInfo.name
                .split(" ")
                .join("_");

        const extension =
            MIME_TYPES[file.mimetype];

        if (!extension) {
            return callback(
                new Error(
                    "Type de fichier invalide."
                )
            );
        }

        const uniqueSuffix =
            `${Date.now()}-${Math.round(
                Math.random() * 1E9
            )}`;

        callback(
            null,
            `${name}_${uniqueSuffix}.${extension}`
        );
    }

});


const uploadThreads =
    multer({
        storage: threadsStorage
    }).single(
        "img_url"
    );


module.exports = {
    uploadItems,
    uploadItemImage,
    uploadItemImages,
    uploadNews,
    uploadThreads
};