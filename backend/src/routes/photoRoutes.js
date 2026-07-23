const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const photoController = require("../controllers/photosController");

router.post("/", upload.array("images", 20), photoController.createPhoto);

router.get("/", photoController.getAllPhotos);

router.put("/:id", upload.single("image"), photoController.updatePhoto);

router.delete("/:id", photoController.deletePhoto);

module.exports = router;
