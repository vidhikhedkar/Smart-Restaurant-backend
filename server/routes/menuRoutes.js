const router = require("express").Router();
const { getMenu, getCategories } = require("../controllers/menuController");

router.get("/", getMenu);
router.get("/categories", getCategories);

module.exports = router;
