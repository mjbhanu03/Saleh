const common = require("../../../Common/common");
const repository = require("../Repository/auth.repository");
const { responseCode } = require("../../../Constant/constant");
const forgotPasswordTemplate = require("../../../E-mail/forgotOtpEmailTemplate");
const signUpOtpTemplate = require("../../../E-mail/signUpOtp");
const { p } = require("framer-motion/m");

const OTP_EXPIRY_MINUTES = 15;
const RESET_LINK_BASE_URL = "http://localhost:3000";

const generateResetToken = (data) => {
  const token = common.generateResetToken(data);
  if (!token.success) return null;
  return token.token;
};

// Generate OTP
const generateOtp = async (data) => {
  try {
    const { country_code = null, phone = null, email, purpose } = data;
    const otp = Math.floor(1000 + Math.random() * 999);
    let user;

    // Check is resend otp timer is more than 30 or not
    let checkOtp;
    if (purpose === "s") {
      checkOtp = await repository.checkOtpViaEmail(email, purpose);
    } else {
      checkOtp = data.email
        ? await repository.checkOtpViaEmail(data.email, data.purpose)
        : await repository.checkOtpViaPhone(
            data.country_code,
            data.phone,
            data.purpose,
          );
    }
    if (checkOtp) {
      if (checkOtp.updated_at > new Date(Date.now() - 30 * 1000))
        return { success: false, code: responseCode.ERROR, key: "pleaseHold" };
    }

    // create Otp here
    if (purpose === "s") {
      const sendMail = await common.sendEmail(
        email,
        "OTP for Sign Up",
        signUpOtpTemplate(otp),
      );

      if (!sendMail || !sendMail.success) {
        return {
          success: false,
          code: responseCode.ERROR,
          key: sendMail.message,
        };
      }
      await repository.createOtpViaEmail(email, otp, purpose);
    }
    // forgot password
    else {
      // if email
      if (data.email) {
        user = await repository.checkEmail(data.email);
        if (!user)
          return {
            success: false,
            code: responseCode.NO_DATA_FOUND,
            key: "userNotFound",
          };
        const sendMail = await common.sendEmail(
          email,
          "OTP for forgot password",
          forgotPasswordTemplate(user.first_name + " " + user.last_name, otp),
        );

        if (!sendMail || !sendMail.success) {
          return {
            success: false,
            code: responseCode.ERROR,
            key: sendMail.message,
          };
        }
        await repository.createOtpViaEmail(user.email, otp, purpose);
      }
      // via phone
      else {
        user = await repository.checkPhone(data.country_code + data.phone);
        if (!user) {
          return {
            success: false,
            code: responseCode.ERROR,
            key: "userNotFound",
          };
        }
        const createOtp = await repository.createOtpViaPhone(
          user.country_code,
          user.phone,
          otp,
          purpose,
        );
        if (!createOtp)
          return {
            success: false,
            code: responseCode.ERROR,
            key: "otpGenerationFailed",
          };
      }
    }

    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "otpSent",
      data: otp,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      code: responseCode.ERROR,
      key: "somethingWentWrong",
    };
  }
};

// Check Credential
const checkCredential = async (data) => {
  try {
    const { email, country_code, phone, username } = data;
    let errors = {
      success: false,
      error: {},
    };
    if (phone) {
      const isPhoneExist = await repository.checkPhone(country_code + phone);
      if (isPhoneExist) errors.error.phone = "phoneAlreadyExist";
    }
    if (username) {
      console.log(username);
      const isUsernameExist = await repository.checkUsername(username);
      if (isUsernameExist) errors.error.username = "usernameAlreadyExist";
    }
    if (email) {
      const isEmailExist = await repository.checkEmail(email);
      if (isEmailExist) errors.error.email = "emailAlreadyExist";
    }

    if (Object.keys(errors.error).length > 0) {
      return { success: false, key: "failed", errors: errors.error };
    }

    return { success: true, key: "success" };
  } catch (error) {
    console.log(error);
    return { success: false, key: "somethingWentWrong" };
  }
};

// Validate OTP
const validateOtp = async (data) => {
  try {
    let {
      country_code,
      phone,
      username,
      email,
      otp,
      purpose,
      device_token,
      device_type,
      device_name,
      device_model,
      os_version,
      uuid,
      ip,
    } = data;

    let isOtpRowExist;
    let user;

    // at the time pf sign up check otp via email but at the time of sign in check otp via phone or username because we are sign in via phone or username not email
    if (purpose === "s") {
      if (email) user = await repository.checkEmail(email);
      if (phone) user = await repository.checkPhone(country_code + phone);
      if (username) user = await repository.checkUsername(username);

      email = user.email;
      // if user not found with email or phone or username then return error
      if (!user)
        return {
          success: false,
          code: responseCode.NO_DATA_FOUND,
          key: "userNotFound",
        };

      // check otp exist or not
      isOtpRowExist = await repository.checkOtpViaEmail(email, purpose);
    }

    // at forgot password
    else {
      user = phone
        ? await repository.checkPhone(country_code + phone)
        : await repository.checkEmail(email);

      if (!user)
        return {
          success: false,
          code: responseCode.NO_DATA_FOUND,
          key: "userNotFound",
        };

      isOtpRowExist = email
        ? await repository.checkOtpViaEmail(email, purpose)
        : await repository.checkOtpViaPhone(country_code, phone, purpose);
    }
    console.log(isOtpRowExist);
    // if otp not exist then return error
    if (!isOtpRowExist)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "otpNotFound",
      };

    // is otp expired
    const TEN_MINUTES = 10 * 60 * 1000;
    const isExpired =
      Date.now() - new Date(isOtpRowExist.updated_at).getTime() > TEN_MINUTES;

    // if otp is expired then return error
    if (isExpired)
      return { success: false, code: responseCode.ERROR, key: "otpExpired" };

    // if otp is not correct then return error
    if (Number(isOtpRowExist.otp) !== Number(otp))
      return { success: false, code: responseCode.ERROR, key: "invalidOtp" };

    // if everything is perfect then update the status
    const updateOtpStatus = await repository.updateOtpStatus(
      isOtpRowExist.otp_id,
    );

    // generate token and save device details and fetch user details and send response if purpose is sign up because at the time of sign up we need to send token and user details in response but at the time of forgot password we just need to send otp verified in response because after forgot password otp verification user will hit another api to reset password
    if (purpose === "s") {
      // Generate Token
      const tokenData = {
        user_id: user.user_id,
        email: user.email,
      };
      const token = common.generateToken(tokenData);
      const deviceData = {
        user_id: user.user_id,
        token: token.token,
        device_token,
        device_type,
        device_name,
        device_model,
        os_version,
        uuid,
        ip,
      };
      // Save Device Details and Token
      const updateDeviceTokenResult =
        await repository.saveUserDeviceDetails(deviceData);
      if (!updateDeviceTokenResult.success)
        return {
          success: false,
          code: responseCode.ERROR,
          key: "deviceDetailsSaveFailed",
        };

      user = {
        user_id: user.user_id,
        first_name: user.first_name,
        last_name: user.last_name,
        username: user.username,
        email: user.email,
        country_code: user.country_code,
        phone: user.phone,
        token: token.token,
      };
      const userVerification = await repository.verifyUser(user.user_id);
      if (!userVerification)
        return {
          success: false,
          code: responseCode.ERROR,
          key: "userVerificationFailed",
        };

      const consumeOtpStatus = await repository.consumeOtpStatus(
        isOtpRowExist.otp_id,
      );
      if (consumeOtpStatus.changedRows === 0)
        return {
          success: false,
          code: responseCode.ERROR,
          key: "failedToUpdateOtp",
        };

      return {
        success: true,
        code: responseCode.SUCCESS,
        key: "otpVerified",
        data: user,
      };
    }

    // if user is not verified and purpose is forgot password and verification is via email then verify user
    if (user.is_verified === 0 && purpose === "f" && email)
      await repository.verifyUser(user.user_id);

    if (updateOtpStatus.changedRows === 0)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "failedToUpdateOtp",
      };
    return { success: true, code: responseCode.SUCCESS, key: "otpVerified" };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      code: responseCode.ERROR,
      key: "somethingWentWrong",
    };
  }
};

// Sign Up
const signUp = async (data) => {
  try {
    let {
      first_name,
      last_name,
      username,
      email,
      country_code,
      phone,
      password,
      device_token,
      device_type,
      device_name,
      device_model,
      os_version,
      uuid,
      ip,
    } = data;
    password = await common.encrypt_card(password);
    // check user credential
    const userExist = await checkCredential({
      username,
      email,
      country_code,
      phone,
    });
    if (!userExist.success)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "userAlreadyExist",
        errors: userExist.errors,
      };

    // Sign Up
    const signUpResult = await repository.signUp(
      first_name,
      last_name,
      username,
      email,
      country_code,
      phone,
      password,
    );
    if (!signUpResult)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "userCreationFailed",
      };

    // generate otp here
    const otp = await generateOtp({ email, purpose: "s" });

    return {
      success: true,
      code: responseCode.PHONE_VERIFICAITON_PENDING,
      key: "phoneVerificationPending",
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      code: responseCode.ERROR,
      key: "somethingWentWrong",
    };
  }
};

// Logout
const logout = async (token, user_id) => {
  try {
    // Check user exist or not
    let user = await repository.getUser(user_id);
    if (!user)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "userNotFound",
      };

    const result = await repository.logout(token, user_id);
    // console.log(result);
    if (result === "somethingWentWrong")
      return { success: false, code: responseCode.ERROR, key: "logoutFailed" };
    return { success: true, code: responseCode.SUCCESS, key: "logoutSuccess" };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      code: responseCode.ERROR,
      key: "somethingWentWrong",
    };
  }
};

// Sign In
const signIn = async (data) => {
  try {
    let user = data.username
      ? await repository.checkUsername(data.username)
      : await repository.checkPhone(data.country_code + data.phone);
    console.log(user)
    if (!user)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "invalidCredentials",
      };
    let password = await common.encrypt_card(data.password);
    const checkPassword = password === user.password;
    // is passowrd correct
    if (!checkPassword)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "invalidPassword",
      };

    // if user is not verified
    if (user.is_verified === 0) {
      const otp = await generateOtp({ email: user.email, purpose: "s" });
      if (otp.key !== "otpSent")
        return { success: false, code: otp.code, key: otp.key };
      return {
        success: false,
        code: responseCode.PHONE_VERIFICAITON_PENDING,
        key: "pleaseCheckEmail",
      };
    }

    // Generate Token
    const tokenData = {
      user_id: user.user_id,
      email: user.email,
    };
    const token = common.generateToken(tokenData);

    // Prepare Device Data
    const deviceData = {
      user_id: user.user_id,
      token: token.token,
      device_token: data.device_token,
      device_type: data.device_type,
      device_name: data.device_name,
      device_model: data.device_model,
      os_version: data.os_version,
      uuid: data.uuid,
      ip: data.ip,
    };
    // Save Device Details and Token
    const updateDeviceTokenResult =
      await repository.saveUserDeviceDetails(deviceData);
    if (!updateDeviceTokenResult.success)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "deviceDetailsSaveFailed",
      };
    console.log(user);
    user = {
      user_id: user.user_id,
      first_name: user.first_name,
      last_name: user.last_name,
      username: user.username,
      email: user.email,
      country_code: user.country_code,
      phone: user.phone,
      language: user.language_name,
      token: token.token,
    };

    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "signInSuccess",
      user,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      code: responseCode.ERROR,
      key: "somethingWentWrong",
    };
  }
};

// change password
const changePassword = async (data, loggedInUser) => {
  try {
    let { current_password, new_password, confirm_password } = data;

    let user = await repository.getUser(loggedInUser.user_id);
    if (!user) return { success: false, key: "userNotFound" };

    let password = await common.encrypt_card(current_password);
    if (user.password !== password)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "invalidCurrentPassword",
      };
    new_password = await common.encrypt_card(new_password);
    const result = await repository.changePassword(user.user_id, new_password);
    if (!result.success) return { success: false, key: "passwordChangeFailed" };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "passwordChangeSuccess",
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      code: responseCode.ERROR,
      key: "somethingWentWrong",
    };
  }
};

// Forgot Password
const forgotPassword = async (data) => {
  try {
    const query =
      data.field_type === "email"
        ? await repository.checkEmail(data.email)
        : await repository.checkPhone(data.country_code + data.phone);
    if (!query) return { success: false, key: "userNotRegistered" };

    if (data.field_type === "email") {
      const resetToken = generateResetToken({
        email: query.email,
        user_id: query.user_id,
      });
      const tokenId = await repository.createResetTokenViaEmail(
        query.email,
        resetToken,
      );
      if (!tokenId)
        return {
          success: false,
          code: responseCode.ERROR,
          key: "resetTokenGenerationFailed",
        };

      const resetLink = `${RESET_LINK_BASE_URL}/reset-password?token=${encodeURIComponent(resetToken)}`;

      const sendMail = await common.sendEmail(
        query.email,
        "Password reset link",
        forgotPasswordTemplate(
          query.first_name + " " + query.last_name,
          resetLink,
        ),
      );

      if (!sendMail || !sendMail.success) {
        return {
          success: false,
          code: responseCode.ERROR,
          key: sendMail.message,
        };
      }

      return {
        success: true,
        code: responseCode.SUCCESS,
        key: "resetTokenSent",
        data: { reset_link: resetLink },
      };
    }

    const otp = await generateOtp({
      country_code: query.country_code,
      phone: query.phone,
      purpose: "f",
    });
    if (!otp || !otp.success)
      return { success: false, code: otp.code, key: otp.key };
    return { success: true, code: otp.code, key: otp.key, data: otp.data };
  } catch (error) {
    console.log(error);
    return { success: false, key: "somethingWentWrong" };
  }
};

// Update Password
const updatePassword = async (data) => {
  try {
    let { email, country_code, phone, token, otp, new_password } = data;

    let user;
    if (email) user = await repository.checkEmail(email);
    if (phone) user = await repository.checkPhone(country_code + phone);
    if (token) {
      const resetToken = await repository.checkResetTokenByToken(token);
      if (!resetToken) return { success: false, key: "resetTokenNotFound" };

      const decodedToken = common.decodeToken(token);
      console.log(decodedToken);
      user = await repository.checkEmail(decodedToken.data.email);
      if (!user) return { success: false, key: "userNotRegistered" };
      new_password = await common.encrypt_card(new_password);
      const result = await repository.changePassword(
        user.user_id,
        new_password,
      );
      if (!result.success)
        return { success: false, key: "passwordChangeFailed" };

      const consumeResetTokenStatus = await repository.consumeResetTokenStatus(
        resetToken.reset_token_id,
      );
      if (consumeResetTokenStatus.changedRows === 0)
        return { success: false, key: "failedToUpdateResetToken" };

      return { success: true, key: "passwordResetSuccess" };
    }

    if (!user) return { success: false, key: "userNotRegistered" };

    if (email && !otp) return { success: false, key: "resetTokenRequired" };

    const verifiedOtp = email
      ? await repository.checkVerifiedOtpViaEmail(email, "f")
      : await repository.checkVerifiedOtpViaPhone(country_code, phone, "f");

    if (!verifiedOtp) return { success: false, key: "otpNotVerified" };

    const expiryTime = OTP_EXPIRY_MINUTES * 60 * 1000;
    if (Date.now() - new Date(verifiedOtp.updated_at).getTime() > expiryTime)
      return { success: false, key: "otpExpired" };

    if (otp && Number(verifiedOtp.otp) !== Number(otp))
      return { success: false, key: "invalidOtp" };

    new_password = await common.encrypt_card(new_password);
    const result = await repository.changePassword(user.user_id, new_password);
    if (!result.success) return { success: false, key: "passwordChangeFailed" };

    const consumeOtpStatus = await repository.consumeOtpStatus(
      verifiedOtp.otp_id,
    );
    if (consumeOtpStatus.changedRows === 0)
      return { success: false, key: "failedToUpdateOtp" };

    return { success: true, key: "passwordResetSuccess" };
  } catch (error) {
    console.log(error);
    return { success: false, key: "somethingWentWrong" };
  }
};

// change language
const changeLanguage = async (data, loggedInUser) => {
  try {
    const { lang_id } = data;
    const result = await repository.changeLanguage(
      loggedInUser.user_id,
      lang_id,
    );

    if (!result)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "languageChangeFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "languageChangeSuccess",
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      code: responseCode.ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch language
const fetchLanguage = async () => {
  try {
    const result = await repository.fetchLanguage();
    if (!result)
      return { success: false, code: responseCode.ERROR, key: "fetchFailed" };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "fetchSuccess",
      data: result,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      code: responseCode.ERROR,
      key: "somethingWentWrong",
    };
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
  changeLanguage,
  fetchLanguage,
};
