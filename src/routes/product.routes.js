
import Product from "../models/product.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import cloudinary from "../config/cloudinary.js";

// Upload image buffer to Cloudinary
const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "ecommerce/products",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve({
            url: result.secure_url,
            public_id: result.public_id,
          });
        }
      }
    );

    stream.end(fileBuffer);
  });
};

// Delete image from Cloudinary
const deleteCloudinaryImage = async (publicId) => {
  if (!publicId) return;

  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error("Cloudinary image deletion failed:", error.message);
  }
};

// Convert string values to boolean
const toBoolean = (value) => {
  return value === true || value === "true";
};


// ========================================
// CREATE PRODUCT (ADMIN)
// ========================================

export const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    price,
    discountPrice,
    category,
    stock,
    isFeatured,
  } = req.body;

  if (
    !name ||
    !description ||
    price === undefined ||
    !category ||
    stock === undefined
  ) {
    throw new ApiError(400, "Please provide all required product details");
  }

  if (Number(price) < 0 || Number(stock) < 0) {
    throw new ApiError(400, "Price and stock cannot be negative");
  }

  if (
    discountPrice !== undefined &&
    discountPrice !== "" &&
    (Number(discountPrice) < 0 ||
      Number(discountPrice) > Number(price))
  ) {
    throw new ApiError(400, "Invalid discount price");
  }

  if (!req.files || req.files.length === 0) {
    throw new ApiError(400, "Please upload at least one product image");
  }

  const uploadedImages = [];

  try {
    for (const file of req.files) {
      const image = await uploadToCloudinary(file.buffer);
      uploadedImages.push(image);
    }

    const product = await Product.create({
      name: name.trim(),
      description,
      price: Number(price),
      discountPrice:
        discountPrice === "" || discountPrice === undefined
          ? undefined
          : Number(discountPrice),
      category,
      stock: Number(stock),
      images: uploadedImages,
      isFeatured: toBoolean(isFeatured),
    });

    return res.status(201).json(
      new ApiResponse(201, product, "Product created successfully")
    );
  } catch (error) {
    await Promise.all(
      uploadedImages.map((image) =>
        deleteCloudinaryImage(image.public_id)
      )
    );

    throw error;
  }
});


// ========================================
// GET ALL PRODUCTS
// ========================================

export const getAllProducts = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    search,
    category,
    minPrice,
    maxPrice,
    sort = "newest",
  } = req.query;

  const pageNumber = Math.max(1, Number(page) || 1);
  const limitNumber = Math.min(100, Math.max(1, Number(limit) || 10));

  const filter = {};

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  if (category) {
    filter.category = category;
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};

    if (minPrice !== undefined) {
      filter.price.$gte = Number(minPrice);
    }

    if (maxPrice !== undefined) {
      filter.price.$lte = Number(maxPrice);
    }
  }

  let sortOption = { createdAt: -1 };

  if (sort === "price-low") {
    sortOption = { price: 1 };
  } else if (sort === "price-high") {
    sortOption = { price: -1 };
  } else if (sort === "oldest") {
    sortOption = { createdAt: 1 };
  }

  const [products, totalProducts] = await Promise.all([
    Product.find(filter)
      .populate("category")
      .sort(sortOption)
      .skip((pageNumber - 1) * limitNumber)
      .limit(limitNumber),

    Product.countDocuments(filter),
  ]);

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        products,
        pagination: {
          currentPage: pageNumber,
          totalPages: Math.ceil(totalProducts / limitNumber),
          totalProducts,
          limit: limitNumber,
        },
      },
      "Products fetched successfully"
    )
  );
});


// ========================================
// GET PRODUCT BY ID
// ========================================

export const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const product = await Product.findById(id).populate("category");

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  return res.status(200).json(
    new ApiResponse(200, product, "Product fetched successfully")
  );
});


// ========================================
// UPDATE PRODUCT (ADMIN)
// ========================================

export const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const product = await Product.findById(id);

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  const {
    name,
    description,
    price,
    discountPrice,
    category,
    stock,
    isFeatured,
  } = req.body;

  const updateData = {};

  if (name !== undefined) updateData.name = name.trim();
  if (description !== undefined) updateData.description = description;
  if (category !== undefined) updateData.category = category;

  if (price !== undefined) {
    if (Number(price) < 0) {
      throw new ApiError(400, "Price cannot be negative");
    }

    updateData.price = Number(price);
  }

  if (stock !== undefined) {
    if (Number(stock) < 0) {
      throw new ApiError(400, "Stock cannot be negative");
    }

    updateData.stock = Number(stock);
  }

  if (discountPrice !== undefined) {
    if (discountPrice === "") {
      updateData.discountPrice = undefined;
    } else {
      const newPrice =
        price !== undefined ? Number(price) : product.price;

      if (
        Number(discountPrice) < 0 ||
        Number(discountPrice) > newPrice
      ) {
        throw new ApiError(400, "Invalid discount price");
      }

      updateData.discountPrice = Number(discountPrice);
    }
  }

  if (isFeatured !== undefined) {
    updateData.isFeatured = toBoolean(isFeatured);
  }

  const uploadedImages = [];

  try {
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const image = await uploadToCloudinary(file.buffer);
        uploadedImages.push(image);
      }

      // Replace old images with newly uploaded images
      updateData.images = uploadedImages;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    ).populate("category");

    // Delete old images only after successful database update
    if (uploadedImages.length > 0) {
      await Promise.all(
        (product.images || []).map((image) =>
          deleteCloudinaryImage(image.public_id)
        )
      );
    }

    return res.status(200).json(
      new ApiResponse(
        200,
        updatedProduct,
        "Product updated successfully"
      )
    );
  } catch (error) {
    await Promise.all(
      uploadedImages.map((image) =>
        deleteCloudinaryImage(image.public_id)
      )
    );

    throw error;
  }
});


// ========================================
// DELETE PRODUCT (ADMIN)
// ========================================

export const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const product = await Product.findByIdAndDelete(id);

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  // Delete product images from Cloudinary
  await Promise.all(
    (product.images || []).map((image) =>
      deleteCloudinaryImage(image.public_id)
    )
  );

  return res.status(200).json(
    new ApiResponse(200, {}, "Product deleted successfully")
  );
});


// ========================================
// GET FEATURED PRODUCTS
// ========================================

export const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({
    isFeatured: true,
  })
    .populate("category")
    .sort({ createdAt: -1 });

  return res.status(200).json(
    new ApiResponse(
      200,
      products,
      "Featured products fetched successfully"
    )
  );
});
