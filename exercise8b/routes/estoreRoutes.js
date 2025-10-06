const express = require("express");

const router = express.Router();

const estoreController = require("../controllers/estoreController");

router.get("/", estoreController.homepage);
router.get("/api/products", estoreController.getProducts);

module.exports = router;