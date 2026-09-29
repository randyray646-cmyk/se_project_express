const ClothingItem = require("../models/clothingItem");

const getItems = (req, res) => {
  ClothingItem.find({})
    .then((items) => {
      res.send(items);
    })
    .catch((err) => {
      res.status(500).send({ message: err.message });
    });
};

const deleteItem = (req, res) => {
  ClothingItem.findByIdandDelete(res.params.itemId)
    .orFail()
    .then((item) => {
      res.send(item);
    })
    .catch((err) => {
      res.status(500).send({ message: err.message });
    });
};

const createItem = (req, res) => {
  const { name, weather, imageUrl } = req.body;
  console.log(req);
  console.log(req.body);

  ClothingItem.create({
    name,
    weather,
    imageUrl,
    owner: req.user._id,
  })
    .then((item) => {
      res.status(201).send({data:item});
      console.log(item);
    })
    .catch((err) => {
      res.status(500).send({ message: "Error from createItem", err });
    });
};

module.exports = {
  getItems,
  createItem,
  deleteItem,
};
