import { body, param } from "express-validator";

export const createEntryValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 255 })
    .withMessage("Title must be at most 255 characters"),

  body("synopsis")
    .trim()
    .notEmpty()
    .withMessage("Synopsis is required")
    .isLength({ max: 500 })
    .withMessage("Synopsis must be at most 500 characters"),

  body("content").trim().notEmpty().withMessage("Content is required"),
];

export const updateEntryValidator = [
  param("id").isUUID().withMessage("Invalid entry ID"),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty")
    .isLength({ max: 255 })
    .withMessage("Title must be at most 255 characters"),

  body("synopsis")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Synopsis cannot be empty")
    .isLength({ max: 500 })
    .withMessage("Synopsis must be at most 500 characters"),

  body("content")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Content cannot be empty"),
];

export const entryIdValidator = [
  param("id").isUUID().withMessage("Invalid entry ID"),
];

