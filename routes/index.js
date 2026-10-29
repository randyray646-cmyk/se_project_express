const router = require("express").Router();
const { login, createUser } = require("../controllers/users");

router.post("/signin", login);
router.post("/signup", createUser);

const userRouter = require("./users");
const clothingItemRouter = require("./clothingItem");

router.use("/users", userRouter);
router.use("/items", clothingItemRouter);

module.exports = router;
