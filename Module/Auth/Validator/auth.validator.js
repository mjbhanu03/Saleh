const joi = require("joi");

// Generate OTP
const generateOtpSchema = joi
  .object({
    email: joi.string().email().when("purpose", {
      is: "s",
      then: joi.required(),
      otherwise: joi.optional(),
    }),
    country_code: joi.string().when("phone", {
      is: joi.exist(),
      then: joi.required(),
      otherwise: joi.optional(),
    }),
    phone: joi.string().optional(),
    purpose: joi.string().valid("s", "f").required(),
  })
  .or("phone", "email");

// Check Credential
const checkCredentialSchema = joi
  .object({
    email: joi.string().email().optional(),
    country_code: joi.string().when("phone", {
      is: joi.exist(),
      then: joi.required(),
      otherwise: joi.optional(),
    }),
    phone: joi.string().optional(),
    username: joi.string().optional(),
  })
  .or("phone", "email", "username");

// Validate OTP
const validateOtpSchema = joi
  .object({
    country_code: joi.string().when("phone", {
      is: joi.exist(),
      then: joi.required(),
      otherwise: joi.optional(),
    }),
    phone: joi.string().optional(),
    email: joi.string().optional(),
    otp: joi.string().length(4).required(),
    purpose: joi.string().valid("s", "f").required(),
    device_token: joi.string().when("purpose", {
      is: "s",
      then: joi.required(),
      otherwise: joi.optional(),
    }),
    device_type: joi.string().valid("a", "i").when("purpose", {
      is: "s",
      then: joi.required(),
      otherwise: joi.optional(),
    }),
    device_name: joi.string().when("purpose", {
      is: "s",
      then: joi.required(),
      otherwise: joi.optional(),
    }),
    device_model: joi.string().when("purpose", {
      is: "s",
      then: joi.required(),
      otherwise: joi.optional(),
    }),
    os_version: joi.string().when("purpose", {
      is: "s",
      then: joi.required(),
      otherwise: joi.optional(),
    }),
    uuid: joi.string().when("purpose", {
      is: "s",
      then: joi.required(),
      otherwise: joi.optional(),
    }),
    ip: joi.string().ip().when("purpose", {
      is: "s",
      then: joi.required(),
      otherwise: joi.optional(),
    }),
  })
  .or("phone", "email");

// Sign Up Schema
const signUpSchema = joi.object({
  first_name: joi.string().optional(),
  last_name: joi.string().optional(),
  username: joi.string().required(),
  email: joi.string().email().required(),
  country_code: joi.string().required(),
  phone: joi.string().required(),
  password: joi.string().required(),
  device_token: joi.string().required(),
  device_type: joi.string().valid("a", "i").required(),
  device_name: joi.string().required(),
  device_model: joi.string().required(),
  os_version: joi.string().required(),
  uuid: joi.string().required(),
  ip: joi.string().ip().required(),
});

// Sign In
const signInSchema = joi
  .object({
    username: joi.string().optional(),
    country_code: joi.string().when("phone", {
      is: joi.exist(),
      then: joi.required(),
      otherwise: joi.optional(),
    }),
    phone: joi.string().optional(),
    password: joi.string().when("email", {
      is: joi.exist(),
      then: joi.required(),
      otherwise: joi.optional(),
    }),
    device_token: joi.string().required(),
    device_type: joi.string().valid("a", "i").required(),
    device_name: joi.string().required(),
    device_model: joi.string().required(),
    os_version: joi.string().required(),
    uuid: joi.string().required(),
    ip: joi.string().ip().required(),
  })
  .or("username", "phone");

const changePasswordSchema = joi.object({
  current_password: joi.string().required(),
  new_password: joi.string().required(),
  confirm_password: joi.string().valid(joi.ref("new_password")).required(),
});

// Forgot Password
const forgotPasswordSchema = joi.object({
  field_type: joi.string().valid("phone", "email").required(),
  email: joi.string().email().when("field_type", {
    is: "email",
    then: joi.required(),
    otherwise: joi.optional(),
  }),
  country_code: joi.string().when("phone", {
    is: joi.exist(),
    then: joi.required(),
    otherwise: joi.optional(),
  }),
  phone: joi.string().when("field_type", {
    is: "phone",
    then: joi.required(),
    otherwise: joi.optional(),
  }),
});

// Update Password
const updatePasswordSchema = joi
  .object({
    token: joi.string().optional(),
    otp: joi.string().length(4).optional(),
    email: joi.string().email().optional(),
    country_code: joi.string().when("phone", {
      is: joi.exist(),
      then: joi.required(),
      otherwise: joi.optional(),
    }),
    phone: joi.string().optional(),
    new_password: joi.string().required(),
    confirm_password: joi.string().valid(joi.ref("new_password")).required(),
  })
  .or("token", "phone", "email")
  .with("token", "new_password");

// change language
const changeLanguageSchema = joi.object({
  lang_id: joi.number().integer().required(),
});

module.exports = {
  generateOtpSchema,
  checkCredentialSchema,
  validateOtpSchema,
  signUpSchema,
  signInSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  updatePasswordSchema,
  changeLanguageSchema,
};
