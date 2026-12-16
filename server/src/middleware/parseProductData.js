import qs from "qs";

const parseProductData = (req, res, next) => {
  try {
    const normalizedBody = {};

    for (const [key, value] of Object.entries(req.body)) {
      normalizedBody[key.trim()] = value;
    }

    const product = qs.parse(qs.stringify(normalizedBody), {
      allowDots: true,
      depth: 10,
      parameterLimit: 1000,
    });

    if (product.price?.amount !== undefined) {
      const amount = product.price.amount.trim();
  
      if (amount !== "") {
          product.price.amount = Number(amount);
      }
    }
    product.isFeatured = product.isFeatured === "true";

    product.images = [];
    product.variants ??= [];

    req.body = product;

    req.productData = product;
    req.productFiles = req.files || [];

    next();
  } catch (error) {
    next(error);
  }
};

export default parseProductData;