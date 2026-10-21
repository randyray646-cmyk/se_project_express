const router = require("express").Router();
const {
  getCurrentUser,
  updateCurrentUser,
} = require("../controllers/users");

router.get("/me", getCurrentUser);
router.put("/me", updateCurrentUser);

// router.get("/", getUsers);
// router.get("/:userId", getUser);
// router.post("/", createUser);

module.exports = router;
