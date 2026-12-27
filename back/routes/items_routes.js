const express = require("express");

const router = express.Router();

const itemsCtrl = require("../controllers/items_ctrl");

const auth = require("../middlewares/auth");

const {
    uploadItemImage,
    uploadItemImages
} = require("../middlewares/multer-config");


/*
 * =========================
 * GET
 * =========================
 */

router.get(
    "/",
    itemsCtrl.getItems
);

router.get(
    "/bySlug/:slug",
    itemsCtrl.getOneItemBySlug
);

router.get(
    "/byCategory/:category",
    itemsCtrl.getItemsByCategory
);

router.get(
    "/bySearch/:searchedValue",
    itemsCtrl.getItemsByResearch
);

router.get(
    "/:uuid",
    itemsCtrl.getOneItem
);


/*
 * =========================
 * CREATE ITEM
 * =========================
 */

router.post(
    "/",
    auth,
    itemsCtrl.createItem
);


/*
 * =========================
 * IMAGES
 * =========================
 */

/*
 * Ajout de plusieurs images
 * pour un objet.
 */
router.post(
    "/images/:uuid",
    auth,
    uploadItemImages,
    itemsCtrl.addImage
);


/*
 * Modification d'une seule image.
 */
router.put(
    "/images/:imgUuid",
    auth,
    uploadItemImage,
    itemsCtrl.updateItemImage
);


/*
 * Suppression d'une image.
 */
router.delete(
    "/images/:imgUuid",
    auth,
    itemsCtrl.deleteItemImg
);


/*
 * =========================
 * UPDATE ITEM
 * =========================
 */

router.put(
    "/:uuid",
    auth,
    itemsCtrl.updateItem
);


/*
 * =========================
 * DELETE ITEM
 * =========================
 */

router.delete(
    "/:uuid",
    auth,
    itemsCtrl.deleteItem
);


module.exports = router;