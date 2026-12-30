import { body, param } from "express-validator";

export const cartItemValidator = [
    body("productId")
        .exists({ values: "falsy" }).withMessage("Product id is required").bail()
        .isMongoId().withMessage("Product id must be a valid mongo Id"),

    body("variantId")
        .exists({ values: "falsy" }).withMessage("Variant id is required").bail()
        .isMongoId().withMessage("Variant id must be a valid mongo id"),

    body("size")
        .exists({ values: "falsy" }).withMessage("Product size is required").bail()
        .isString().withMessage("Size must be a string").bail()
        .isIn(["XS", "S", "M", "L", "XL", "XXL"]).withMessage("Invalid product size"),

    body("quantity")
        .exists({ values: "falsy" }).withMessage("Quantity is required").bail()
        .isInt({ min: 1 }).withMessage("Quantity must be minimum 1").toInt(),
]





export const updateCartItemValidator = [
    param("itemId")
        .isMongoId().withMessage("Invalid cart item id"),

    body("quantity")
        .exists().withMessage("Quantity is required").bail()
        .isInt({ min: 1, max: 10 }).withMessage("Quantity must be between 1 and 10"),
]




export const deleteCartItemValidator = [
    param("itemId")
        .isMongoId().withMessage("Invalid cart item id"),
]