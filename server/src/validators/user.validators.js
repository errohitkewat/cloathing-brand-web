import { body } from "express-validator";


export const updateAddressValidator = [
    body("street")
        .exists().withMessage("Street is required").bail()
        .isString().withMessage("Street must be a string").bail()
        .trim()
        .notEmpty().withMessage("Street can't be empty"),

    body("city")
        .exists().withMessage("Sity is required").bail()
        .isString().withMessage("City must be a string").bail()
        .trim()
        .notEmpty().withMessage("City cannot be empty"),

    body("state")
        .exists().withMessage("State is required").bail()
        .isString().withMessage("State must be a string").bail()
        .trim()
        .notEmpty().withMessage("State cannot be empty"),

    body("pincode")
        .exists().withMessage("Pincode is required").bail()
        .isString().withMessage("Pincode must be a string").bail()
        .trim()
        .matches(/^[1-9]\d{5}$/).withMessage("Please enter a valid pincode"),
]



export const updateUserProfileValidator = [
    body("name")
        .optional()
        .isString().withMessage("Name must be a String").bail()
        .trim()
        .isLength({ min: 2, max: 50 }).withMessage("Name must be between 2 - 50 characters long"),

    body("phone")
        .optional()
        .isString().withMessage("Phone must be a string").bail()
        .trim()
        .matches(/^[6-9]\d{9}$/).withMessage("Please enter a valid indian phone number"),
]