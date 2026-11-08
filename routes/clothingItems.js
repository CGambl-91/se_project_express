const router = require("express").Router();
const {
  createClothingItem,
  deleteClothingItem,
  likeClothingItem,
  dislikeClothingItem,
} = require("../controllers/clothingItems");

router.post("/", createClothingItem);

router.delete("/:itemId", deleteClothingItem);

router.put("/:itemId/likes", likeClothingItem);

router.delete("/:itemId/likes", dislikeClothingItem);

module.exports = router;
