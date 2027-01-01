import Favorite from "../models/FavoriteItem.js";
import { errorResponse, successResponse } from "../utils/apiResponse.js";

const addToFavorite = async (req, res, next) => {
  try {
    const userId = req.userId;
    const productId = req.params.id;

    const favItem = await Favorite.findOneAndUpdate(
      { user: userId },
      { $addToSet: { products: productId } },
      { returnDocument: "after", upsert: true },
    ).populate("products");

    return successResponse(res, {
      statusCode: 200,
      message: "product added to favorite successfully",
      data: favItem,
    });
  } catch (err) {
    next(err);
  }
};

const removeFavorite = async (req, res, next) => {
  try {
    const userId = req.userId;
    const productId = req.params.id;

    const removedFavItem = await Favorite.findOneAndUpdate(
      { user: userId },
      { $pull: { products: productId } },
      { returnDocument: "after" },
    ).populate("products");
    if (!removedFavItem) {
      return res.status(404).json({
        message: "Product not found!",
      });
    }
    return successResponse(res, {
      statusCode: 200,
      message: "product removed from favorite",
      data: removedFavItem,
    });
  } catch (err) {
    next(err);
  }
};

const getFavItem = async (req, res, next) => {
  try {
    const userId = req.userId;

    const favorite = await Favorite.findOne({ user: userId }).populate(
      "products",
    );

    return successResponse(res, {
      statusCode: 200,
      data: favorite?.products || [],
    });
  } catch (err) {
    next(err);
  }
};

export { addToFavorite, removeFavorite, getFavItem };
