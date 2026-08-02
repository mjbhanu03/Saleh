const express = require("express");
const router = express.Router();
const controller = require("../Controller/auth.controller");
const common = require("../../../Common/common");
const validator = require("../Validator/auth.validator");
const { sendResponse } = require("../../../Common/Middleware/middleware");
const { responseCode } = require("../../../Constant/constant");

// Generate OTP
router.post(
  "/generateOtp",
  common.validate(validator.generateOtpSchema),
  controller.generateOtp,
);

// Check Credential
router.post(
  "/checkCredential",
  common.validate(validator.checkCredentialSchema),
  controller.checkCredential,
);

// Validate OTP
router.post(
  "/validateOtp",
  common.validate(validator.validateOtpSchema),
  controller.validateOtp,
);

// Sign Up
router.post(
  "/signUp",
  common.validate(validator.signUpSchema),
  controller.signUp,
);

// Logout
router.get("/logout", controller.logout);

// Sign In
router.post(
  "/signIn",
  common.validate(validator.signInSchema),
  controller.signIn,
);

// change password
router.post(
  "/changePassword",
  common.validate(validator.changePasswordSchema),
  controller.changePassword,
);

// Forgot Password
router.post(
  "/forgotPassword",
  common.validate(validator.forgotPasswordSchema),
  controller.forgotPassword,
);

// Update Password via OTP
router.post(
  "/updatePassword",
  common.validate(validator.updatePasswordSchema),
  controller.updatePassword,
);

// change language
router.post(
  "/changeLanguage",
  common.validate(validator.changeLanguageSchema),
  controller.changeLanguage,
);

// fetch language
router.get('/fetchLanguage', controller.fetchLanguage);

module.exports = router;
