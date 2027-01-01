import Product from "../models/Product.js";
import cloudinary from "../config/cloudinary.js";
import { errorResponse, successResponse } from "../utils/apiResponse.js";

// takes info and creates a product
const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      price,
      description,
      countInStock,
      category,
      color,
      discount,
      isVisible,
    } = req.validated;

    const images = (req.files || []).map((file) => ({
      url: file.path,
      publicId: file.filename,
    }));

    const productData = {
      name,
      price,
      description,
      countInStock,
      category,
      color,
      images,
    };

    if (discount.percentage !== 0 || discount.isActive !== false) {
      productData.discount = discount;
    }
    if (isVisible !== true) {
      productData.isVisible = isVisible;
    }

    const product = await Product.create(productData);

    return successResponse(res, {
      statusCode: 201,
      message: "product created successfully",
      data: product,
    });
  } catch (err) {
    next(err);
  }
};

const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({}).populate("category");

    return successResponse(res, { statusCode: 200, data: products });
  } catch (err) {
    next(err);
  }
};

const getSingleProduct = async (req, res, next) => {
  try {
    const singleProduct = await Product.findById(req.params.id);

    if (!singleProduct) {
      return errorResponse(res, {
        statusCode: 404,
        message: "Product not found!",
      });
    }

    return successResponse(res, { statusCode: 200, data: singleProduct });
  } catch (err) {
    next(err);
  }
};

const getActiveProducts = async (req, res, next) => {
  try {
    const activeProducts = await Product.find({ isVisible: true }).populate(
      "category",
    );

    if (!activeProducts) {
      return errorResponse(res, {
        statusCode: 404,
        message: "Products not found",
      });
    }

    return successResponse(res, { statusCode: 200, data: activeProducts });
  } catch (err) {
    next(err);
  }
};

const getSingleActiveProduct = async (req, res, next) => {
  try {
    const singleProduct = await Product.findOne({
      _id: req.params.id,
      isVisible: true,
    });

    if (!singleProduct) {
      return errorResponse(res, {
        statusCode: 404,
        message: "Product not found!",
      });
    }

    return successResponse(res, { statusCode: 200, data: singleProduct });
  } catch (err) {
    next(err);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.validated;

    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedProduct) {
      return errorResponse(res, {
        statusCode: 404,
        message: "Product not found!",
      });
    }

    return successResponse(res, { statusCode: 200, data: updatedProduct });
  } catch (err) {
    console.error(err.message);
    next(err);
  }
};

const quickUpdateProduct = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { price, countInStock } = req.validated;

    const updateData = {};

    if (price !== undefined) updateData.price = price;

    if (countInStock !== undefined) {
      updateData.countInStock = countInStock;
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedProduct) {
      return errorResponse(res, {
        statusCode: 404,
        message: "Product not found!",
      });
    }
    return successResponse(res, { statusCode: 200, data: updatedProduct });
  } catch (err) {
    next(err);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return errorResponse(res, {
        statusCode: 404,
        message: "Product not found!",
      });
    }

    if (deletedProduct.images?.length) {
      await Promise.all(
        deletedProduct.images.map((img) => {
          return cloudinary.uploader.destroy(img.publicId);
        }),
      );
    }

    return successResponse(res, {
      statusCode: 200,
      message: "Product deleted successfully",
      data: deletedProduct,
    });
  } catch (err) {
    next(err);
  }
};

const toggleVisibility = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return errorResponse(res, {
        statusCode: 404,
        message: "Product not found!",
      });
    }

    product.isVisible = !product.isVisible;
    await product.save();

    return successResponse(res, { statusCode: 200, data: product });
  } catch (err) {
    next(err);
  }
};

export {
  createProduct,
  getProducts,
  getSingleActiveProduct,
  getSingleProduct,
  updateProduct,
  deleteProduct,
  quickUpdateProduct,
  getActiveProducts,
  toggleVisibility,
};
