const router = require("express").Router();

const {
  getItems,
  createItem,
  deleteItem,
} = require('../controllers/clothingItem');

router.get("/", getItems);
router.post("/", createItem);
router.get("/:itemId", deleteItem);

module.exports = router;