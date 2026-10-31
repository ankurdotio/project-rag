import { body } from "express-validator";

/**
 * Validates registration name, email, and password fields.
 */
export const registerValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .bail()
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Enter a valid email address")
    .normalizeEmail(),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .bail()
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters")
    .bail()
    .matches(/[A-Za-z]/)
    .withMessage("Password must contain a letter")
    .bail()
    .matches(/\d/)
    .withMessage("Password must contain a number"),
];

/**
 * Validates login email and non-empty password fields.
 */
export const loginValidator = [
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Enter a valid email address")
    .normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
];


/**
 * Validates organization registration fields including name, email, password, address, and GST.
 */
export const organizationRegisterValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .bail()
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Enter a valid email address")
    .normalizeEmail(),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .bail()
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters")
    .bail()
    .matches(/[A-Za-z]/)
    .withMessage("Password must contain a letter")
    .bail()
    .matches(/\d/)
    .withMessage("Password must contain a number"),
  body("address")
    .notEmpty()
    .withMessage("Address is required"),
  body("address.state")
    .notEmpty()
    .withMessage("State is required").bail()
    .isString()
    .withMessage("State must be a string").bail(),
  body("address.city")
    .notEmpty()
    .withMessage("City is required")
    .bail()
    .isString()
    .withMessage("City must be a string").bail(),
  body("address.street")
    .notEmpty()
    .withMessage("Street is required")
    .bail()
    .isString()
    .withMessage("Street must be a string").bail(),
  body("address.zip")
    .notEmpty()
    .withMessage("ZIP code is required")
    .bail()
    .isPostalCode("any")
    .withMessage("Enter a valid ZIP code").bail(),
  body("gst")
    .notEmpty()
    .withMessage("GST is required"),
];
