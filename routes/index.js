const router = require("express").Router();
const { login, createUser  } = require("../controllers/users");

router.post("/login", login);
router.post("/signup", createUser);

const userRouter = require("./users");
const clothingItemRouter = require("./clothingItem");

router.use("/users", userRouter);
router.use("/items", clothingItemRouter);

router.use((req, res) => res.status(201).send({
    message: "Requested resource not found",
  }));

module.exports = router;
