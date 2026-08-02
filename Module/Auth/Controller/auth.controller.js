const validateJoi = require("../Validator/auth.validator");
const common = require("../../../Common/common");
const { sendResponse } = require("../../../Common/Middleware/middleware");
const { responseCode, statusCode } = require("../../../Constant/constant");
const service = require("../Service/auth.service");
const { s } = require("framer-motion/m");

// Generate OTP
const generateOtp = async (req, res) => {
  try {
    const result = await service.generateOtp(req.body);
    if (!result.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        responseCode.ERROR,
        { key: result.key },
        {},
      );
      return;
    } else {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        responseCode.SUCCESS,
        { key: result.key }
      );
      return;
    }
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      501,
      responseCode.ERROR,
      { key: "internalServerError" },
      {},
    );
  }
};

// Check Credential
const checkCredential = async (req, res) => {
  try {
    const result = await service.checkCredential(req.body);

    if (!result.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        responseCode.ERROR,
        { key: "failed" },
        result.errors,
      );
      return;
    } else {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        responseCode.SUCCESS,
        { key: "success" },
        {},
      );
      return;
    }
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      501,
      responseCode.ERROR,
      { key: "internalServerError" },
      {},
    );
  }
};

// Validate OTP
const validateOtp = async (req, res) => {
  try {
    const result = await service.validateOtp(req.body);
    if (!result.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        responseCode.ERROR,
        { key: result.key },
        {},
      );
      return;
    } else {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        responseCode.SUCCESS,
        { key: result.key },
        result.data,
      );
      return;
    }
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      501,
      responseCode.ERROR,
      { key: "internalServerError" },
      {},
    );
  }
};

// Sign Up
const signUp = async (req, res) => {
  try {
    const result = await service.signUp(req.body);

    if (!result.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.errors,
      );
      return;
    } else {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.user,
      );
      return;
    }
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      statusCode.INTERNAL_SERVER_ERROR,
      responseCode.ERROR,
      { key: "internalServerError" },
      {},
    );
  }
};

// Logout
const logout = async (req, res) => {
  try {
    const result = await service.logout(req.headers.token, req.user.user_id);
    if (!result.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.errors,
      );
      return;
    } else {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        {},
      );
      return;
    }
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      statusCode.INTERNAL_SERVER_ERROR,
      responseCode.ERROR,
      { key: "internalServerError" },
      {},
    );
  }
};

// Sign In
const signIn = async (req, res) => {
  try {
    console.log(req.body)
    const result = await service.signIn(req.body);
    if (!result.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.errors,
      );
      return;
    } else {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.user,
      );
      return;
    }
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      501,
      responseCode.ERROR,
      { key: "internalServerError" },
      {},
    );
  }
};

// Change Password
const changePassword = async (req, res) => {
  try {
    const result = await service.changePassword(req.body, req.user);
    if (!result.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.errors,
      );
      return;
    } else {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        {},
      );
      return;
    }
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      statusCode.INTERNAL_SERVER_ERROR,
      responseCode.ERROR,
      { key: "internalServerError" },
      {},
    );
  }
};

// Forgot Password
const forgotPassword = async (req, res) => {
  try {
    const result = await service.forgotPassword(req.body);
    if (!result.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.errors,
      );
      console.log("yes", result, responseCode.SUCCESS);
      return;
    } else {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key }
      );
      return;
    }
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      statusCode.INTERNAL_SERVER_ERROR,
      result.code,
      { key: result.key },
      {},
    );
  }
};

// Update Password via Email OTP
const updatePassword = async (req, res) => {
  try {
    const result = await service.updatePassword(req.body);
    if (!result.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        responseCode.ERROR,
        { key: result.key },
        result.errors,
      );
      return;
    } else {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        responseCode.SUCCESS,
        { key: result.key },
        {},
      );
      return;
    }
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      501,
      responseCode.ERROR,
      { key: "internalServerError" },
      {},
    );
  }
};

// fetch language
const fetchLanguage = async (req, res) => {
  try {
    const result = await service.fetchLanguage();
    if (!result.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.errors,
      );
      return;
    } else {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.data,
      );
      return;
    }
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      statusCode.INTERNAL_SERVER_ERROR,
      responseCode.ERROR,
      { key: "internalServerError" },
      {},
    );
  }
};

// change language
const changeLanguage = async (req, res) => {
  try {
    const result = await service.changeLanguage(req.body, req.user);

    if (!result.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.errors,
      );
      return;
    } else {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        responseCode.SUCCESS,
        { key: result.key },
        {},
      );
      return;
    }
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      statusCode.INTERNAL_SERVER_ERROR,
      responseCode.ERROR,
      { key: "internalServerError" },
      {},
    );
  }
};
module.exports = {
  generateOtp,
  checkCredential,
  validateOtp,
  signUp,
  logout,
  signIn,
  changePassword,
  forgotPassword,
  updatePassword,
  fetchLanguage,
  changeLanguage,
};
