const router = require("express").Router();
const { getUsers, createUser, getUser, likeItem, dislikeItem } = require("../controllers/users");

router.get("/", getUsers);
router.get("/:userId", getUser);
router.post("/", createUser);

module.exports = router;
