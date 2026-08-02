const { create } = require("framer-motion/m");
const conn = require("../../../Config/db");
const { get } = require("../Routes/auth.routes");

// Check Email
const checkEmail = async (email) => {
  const [[query]] = await conn.query(
    `select * from tbl_user where email = ? AND is_active = 1 and is_deleted = 0`,
    [email],
  );

  return query;
};

// Check reset token via email
const checkResetTokenViaEmail = async (email) => {
  const [query] = await conn.query(
    `select * from tbl_reset_token where email=? and is_used=0 and is_consumed=0 order by updated_at desc limit 1`,
    [email],
  );

  return query[0];
};

// Create reset token via email
const createResetTokenViaEmail = async (email, token) => {
  await conn.query(
    `update tbl_reset_token set is_consumed=1 where email=? and is_consumed=0`,
    [email],
  );

  const [query] = await conn.query(
    `insert into tbl_reset_token(email, token) values(?, ?)`,
    [email, token],
  );

  return query.insertId;
};

// consume reset token
const consumeResetTokenStatus = async (reset_token_id) => {
  const [query] = await conn.query(
    `update tbl_reset_token set is_used=1, is_consumed=1 where reset_token_id=? and is_used=0 and is_consumed=0`,
    [reset_token_id],
  );
  return query;
};

// fetch active reset token by token
const checkResetTokenByToken = async (token) => {
  const [query] = await conn.query(
    `select * from tbl_reset_token where token=? and is_used=0 and is_consumed=0 order by updated_at desc limit 1`,
    [token],
  );
  return query[0];
};

// Check Phone
const checkPhone = async (phone) => {
  const [[query]] = await conn.query(
    `select 
        u.user_id, u.first_name, u.last_name, u.username, u.email, u.password, u.country_code, u.phone, u.profile_pic, u.location_name, u.current_latitude, u.current_longitude, u.is_verified, u.is_active, u.is_deleted, l.lang_id as language_id, l.name as language_name
    from tbl_user u 
    left join tbl_lang l on l.lang_id = u.lang_id  where concat(u.country_code, u.phone) = ? and u.is_deleted = 0 and u.is_active=1`,
    [phone],
  );
  return query;
};

// get user by id
const getUserById = async (user_id) => {
  const [[query]] = await conn.query(
    `select 
        u.user_id, u.first_name, u.last_name, u.username, u.email, u.password, u.country_code, u.phone, u.profile_pic, u.location_name, u.current_latitude, u.current_longitude, u.is_verified, u.is_active, u.is_deleted, l.lang_id as language_id, l.name as language_name
    from tbl_user u 
    left join tbl_lang l on l.lang_id = u.lang_id where u.user_id = ?`,
    [user_id],
  );
  return query;
};

// Check Username
const checkUsername = async (username) => {
  const [[query]] = await conn.query(
    `select 
    u.user_id, u.first_name, u.last_name, u.username, u.email, u.password, u.country_code, u.phone, u.profile_pic, u.location_name, u.current_latitude, u.current_longitude, u.is_verified, u.is_active, u.is_deleted, l.lang_id as language_id, l.name as language_name 
    from tbl_user u 
    left join tbl_lang l on l.lang_id = u.lang_id 
    where u.username = ? and u.is_deleted = 0 and u.is_active=1`,
    [username],
  );
  return query;
};

// Check OTP via Phone
const createOtpViaPhone = async (country_code, phone, otp, purpose) => {
  await conn.query(
    `update tbl_otp set is_consumed=1 where country_code=? and phone=? and purpose=? and is_used=0 and is_consumed=0`,
    [country_code, phone, purpose],
  );

  const [query] = await conn.query(
    `Insert into tbl_otp(country_code, phone, otp, purpose) values(?, ?, ?, ?)`,
    [country_code, phone, otp, purpose],
  );

  return query;
};

// Create OTP via Email
const createOtpViaEmail = async (email, otp, purpose) => {
  await conn.query(
    `update tbl_otp set is_consumed=1 where email=? and purpose=? and is_used=0 and is_consumed=0`,
    [email, purpose],
  );

  const [query] = await conn.query(
    `Insert into tbl_otp(email, otp, purpose) values(?, ?, ?)`,
    [email, otp, purpose],
  );

  return query.insertId;
};

// Check OTP
const checkOtpViaPhone = async (country_code, phone, purpose) => {
  console.log(country_code, phone, purpose);
  const [query] = await conn.query(
    `select * from tbl_otp where country_code=? and phone=? and is_used=0 and is_consumed=0 and purpose=? order by updated_at desc limit 1`,
    [country_code, phone, purpose],
  );

  return query[0];
};

// Check OTP
const checkOtpViaEmail = async (email, purpose) => {
  const [query] = await conn.query(
    `select * from tbl_otp where email=? and is_used=0 and is_consumed=0 and purpose=? order by updated_at desc limit 1`,
    [email, purpose],
  );

  return query[0];
};

// Check verified OTP via Email
const checkVerifiedOtpViaEmail = async (email, purpose) => {
  const [query] = await conn.query(
    `select * from tbl_otp where email=? and is_used=1 and is_consumed=0 and purpose=? order by updated_at desc limit 1`,
    [email, purpose],
  );

  return query[0];
};

// Check verified OTP via Phone
const checkVerifiedOtpViaPhone = async (country_code, phone, purpose) => {
  const [query] = await conn.query(
    `select * from tbl_otp 
     where country_code=? 
     and phone=? 
     and is_used=1 
    and is_consumed=0
     and purpose=? 
     order by updated_at desc limit 1`,
    [country_code, phone, purpose],
  );

  return query[0];
};

// Check User Verification
const checkUserVerification = async (email, purpose) => {
  const [query] = await conn.query(
    `select * from tbl_otp where email=? and purpose=? and is_used=1 and is_consumed=0 order by updated_at desc limit 1`,
    [email, purpose],
  );
  return query[0];
};

// Update OTP Status
const updateOtpStatus = async (otp_id) => {
  const [query] = await conn.query(
    `update tbl_otp set is_used=1 where otp_id=?`,
    [otp_id],
  );
  return query;
};

// Consume OTP
const consumeOtpStatus = async (otp_id) => {
  const [query] = await conn.query(
    `update tbl_otp set is_consumed=1 where otp_id=? and is_used=1 and is_consumed=0`,
    [otp_id],
  );
  return query;
};

// Get User
const getUser = async (field) => {
  const [[query]] = await conn.query(
    `select * from tbl_user where (user_id=? or concat(country_code, phone) = ?  or email = ?) and (is_deleted = 0 and is_active = 1) limit 1`,
    [field, field, field],
  );

  return query;
};

// Signup
const signUp = async (
  first_name,
  last_name,
  username,
  email,
  country_code,
  phone,
  password,
) => {
  try {
    const insertObject = {
      first_name,
      last_name,
      username,
      email,
      country_code,
      phone,
      password,
    };

    const [query] = await conn.query(
      `Insert into tbl_user SET ?`,
      insertObject,
    );

    return query.insertId;
  } catch (error) {
    console.error(error);
    return { success: false, key: "somethingWentWrong" };
  }
};

// Save User Device Details
const saveUserDeviceDetails = async (device_details) => {
  try {
    const object = {
      user_id: device_details.user_id,
      token: device_details.token,
      device_token: device_details.device_token,
      device_type: device_details.device_type,
      device_name: device_details.device_name,
      device_model: device_details.device_model,
      os_version: device_details.os_version,
      uuid: device_details.uuid,
      ip: device_details.ip,
    };

    const [query] = await conn.query(`insert into tbl_user_device set ?`, [
      object,
    ]);

    return { success: true, key: "deviceDetailsSaved" };
  } catch (error) {
    console.error(error);
    return { success: false, key: "somethingWentWrong" };
  }
};

// Logout
const logout = async (token, user_id) => {
  try {
    const [query] = await conn.query(
      `update tbl_user_device set is_active=0 where user_id=? and token=? and is_active=1`,
      [user_id, token],
    );
    return query.affectedRows;
  } catch (error) {
    console.error(error);
    return "somethingWentWrong";
  }
};

// Update Password
const changePassword = async (user_id, new_password) => {
  try {
    const [query] = await conn.query(
      `update tbl_user set password = ? where user_id = ?`,
      [new_password, user_id],
    );
    if (query.affectedRows > 0)
      return { success: true, key: "passwordChanged" };
    return { success: false, key: "failedToupdate" };
  } catch (error) {
    console.error(error);
    return { success: false, key: "somethingWentWrong" };
  }
};

// Check Token
const checkToken = async (token) => {
  try {
    const [[isTokenLoggedOut]] = await conn.query(
      `select 1 from tbl_user_device where token = ? and is_active = 1`,
      [token],
    );
    return isTokenLoggedOut;
  } catch (error) {
    console.error(error);
    return false;
  }
};

// Verify User
const verifyUser = async (user_id) => {
  const [query] = await conn.query(
    `update tbl_user set is_verified=1 where user_id=?`,
    [user_id],
  );
  return query.affectedRows;
};

// change language
const changeLanguage = async (user_id, lang_id) => {
  const [query] = await conn.query(
    `update tbl_user set lang_id = ? where user_id = ?`,
    [lang_id, user_id],
  );

  return query.affectedRows;
};

// fetch language
const fetchLanguage = async () => {
  const [query] = await conn.query(
    `select lang_id, name from tbl_lang where is_active=1 and is_delete=0`,
  );
  return query;
};

module.exports = {
  checkEmail,
  checkPhone,
  checkUsername,
  checkResetTokenViaEmail,
  checkResetTokenByToken,
  createOtpViaPhone,
  createOtpViaEmail,
  createResetTokenViaEmail,
  checkUserVerification,
  checkOtpViaPhone,
  checkOtpViaEmail,
  checkVerifiedOtpViaEmail,
  updateOtpStatus,
  consumeOtpStatus,
  consumeResetTokenStatus,
  signUp,
  saveUserDeviceDetails,
  getUser,
  logout,
  changePassword,
  checkToken,
  verifyUser,
  checkVerifiedOtpViaPhone,
  changeLanguage,
  fetchLanguage,
  getUserById,
};
