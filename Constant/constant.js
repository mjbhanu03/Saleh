const responseCode = {
  API_ERROR: -1,
  ERROR: 0,
  SUCCESS: 1,
  NO_DATA_FOUND: 2,
  VALIDATION_ERROR: 3,
  PHONE_VERIFICAITON_PENDING: 4
}
const statusCode = {
  SUCCESS: 200,
  AUTHENTICATION_ERROR: 401,
  INTERNAL_SERVER_ERROR: 500
}
const from_email = "jaymange263@gmail.com"

module.exports = { responseCode, from_email, statusCode }