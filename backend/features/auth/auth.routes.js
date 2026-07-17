const express = require("express");

const router = express.Router();

const authController = require("./auth.controller");

const validate = require("../../middleware/validate");

const { signupSchema, loginSchema } =
  require("./auth.validation");

const { protect } = require("../../middleware/authMiddleware");

router.post(
  "/signup",
  validate(signupSchema),
  authController.signup
);

router.post(
  "/login",
  validate(loginSchema),
  authController.login
);

router.get(
    "/me",
    protect,
    authController.getCurrentUser
);

module.exports = router;