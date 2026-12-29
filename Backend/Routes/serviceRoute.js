const express = require("express");
const router = express.Router();

const ServiceController = require("../Controllers/serviceController");

const serviceController = new ServiceController();

router.get("/categories", serviceController.getCategories);

router.get("/", serviceController.getAllServices);

module.exports = router;