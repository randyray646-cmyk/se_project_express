const User = require("../models/user");

const getUsers = (req, res) => {
  User.find({})
    .then((users) => {
      res.status(200).send(users);
    })
    .catch((err) => {
      console.error(err);
      res
        .status(500)
        .send({ message: "An error has occurred while retrieving users", err });
    });
};

const getUser = (req, res) => {
  User.findById(req.params.userId)
    .orFail()
    .then((user) => {
      res.send(user);
    })
    .catch((err) => {
      console.error(err);
      if (err.name === "CastError") {
        return res.status(400).send({
          message: "Invalid user ID",
        });
      }
        res.status(404).send({
          message: "User not found",
        });
    });
};

const createUser = (req, res) => {
  const { name, avatar } = req.body;

  User.create({ name, avatar })
    .then((user) => {
      res.status(201).send(user);
    })
    .catch((err) => {
      console.error(err.name);
      if (err.name === "ValidationError") {
        return res.status(400).send({ message: "Invalid user data", err });
      }
      res.status(500).send({
        message: "An error has occurred while creating the user",
        err,
      });
    });
};

module.exports = { getUsers, createUser, getUser };
