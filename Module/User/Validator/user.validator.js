const joi = require("joi");

// change location schema
const changeLocationSchema = joi.object({
  location_name: joi.string().required(),
  latitude: joi.number().required(),
  longitude: joi.number().required(),
});

// report
const reportSchema = joi.object({
  advertisement_id: joi.number().required(),
  reason_id: joi.number().required(),
  description: joi.string().when("reason_id", {
    is: "6", // if reason_id is '6' (other), then description is required
    then: joi.string().required(),
    otherwise: joi.string().optional(),
  }),
});

// fetch favourites
const fetchFavouritesSchema = joi.object({
  page: joi.number().integer().optional(),
  limit: joi.number().integer().optional(),
});

// add favourite
const addFavouriteSchema = joi.object({
  advertisement_id: joi.number().integer().required(),
});

// fetch my ads
const fetchMyAdsSchema = joi.object({
  page: joi.number().integer().optional(),
  limit: joi.number().integer().optional(),
});

// fetch notifications
const fetchNotificationSchema = joi.object({
  page: joi.number().integer().optional(),
  limit: joi.number().integer().optional(),
});

// fetch advertisement
const fetchAdvertisementSchema = joi.object({
  page: joi.number().integer().optional(),
  limit: joi.number().integer().optional(),
  category_id: joi.number().integer().optional(),
  sub_category_id: joi.number().integer().optional(),
  attribute_id: joi.number().integer().optional(),
  region: joi.string().optional().allow(""),
  search: joi.string().optional().allow(""),
  sort_by: joi
    .string()
    .valid(
      "categoryAtoZ",
      "categoryZtoA",
      "subCategoryAtoZ",
      "subCategoryZtoA",
      "distance",
    )
    .optional(),
});

// edit profile
const editProfileSchema = joi.object({
  first_name: joi.string().required(),
  last_name: joi.string().required(),
  email: joi.string().email().required(),
  country_code: joi.string().required(),
  phone: joi.string().required(),
  username: joi.string().required(),
});

// create contact us
const createContactUsSchema = joi.object({
  first_name: joi.string().required(),
  last_name: joi.string().required(),
  email: joi.string().email().required(),
  subject: joi.string().required(),
  description: joi.string().required(),
});

// create advertisement
const createAdvertisementSchema = joi.object({
  title: joi.string().required(),
  description: joi.string().required(),
  latitude: joi.number().required(),
  longitude: joi.number().required(),
  location_name: joi.string().required(),
  city: joi.string().required(),
  state: joi.string().required(),
  country: joi.string().required(),
  sub_category_id: joi.number().required(),
  attribute_id: joi.number().required(),
  additional_info: joi.string().optional().allow(""),
  extra_info: joi.string().optional().allow(""),
  price: joi.number().required(),
  qty: joi.number().integer().required(),
});

// edit advertisement
const editAdvertisementSchema = joi.object({
  advertisement_id: joi.number().required(),
  title: joi.string().required(),
  description: joi.string().required(),
  latitude: joi.number().required(),
  longitude: joi.number().required(),
  location_name: joi.string().required(),
  city: joi.string().required(),
  state: joi.string().required(),
  country: joi.string().required(),
  sub_category_id: joi.number().required(),
  attribute_id: joi.number().required(),
  additional_info: joi.string().optional().allow(""),
  extra_info: joi.string().optional().allow(""),
  price: joi.number().required(),
  qty: joi.number().integer().required(),
});

// add advertisement media
const addAdvertisementMediaSchema = joi.object({
  advertisement_id: joi.number().required(),
});

// remove advertisement media
const removeAdvertisementMediaSchema = joi.object({
  advertisement_id: joi.number().required(),
  advertisement_data_id: joi.number().required(),
});

// delete advertisement
const deleteAdvertisementSchema = joi.object({
  advertisement_id: joi.number().required(),
});

// add or update cart item
const cartItemSchema = joi.object({
  advertisement_id: joi.number().required(),
  quantity: joi.number().integer().min(0).required(),
});

// create order
const createOrderSchema = joi.object({
  payment_id: joi.number().integer().required(),
  address_id: joi.number().integer().required(),
  tax_id: joi.number().integer().required(),
});

// create payment
const createPaymentSchema = joi.object({
  payment_type: joi.string().valid("COD", "UPI", "Card").required(),
  card_detail_id: joi.number().integer().when("payment_type", {
    is: "Card",
    then: joi.required(),
    otherwise: joi.optional(),
  }),
  upi_id: joi.string().when("payment_type", {
    is: "UPI",
    then: joi.required(),
    otherwise: joi.optional().allow(""),
  }),
  status: joi.string().valid("Pending", "Paid", "Failed").required(),
});

// fetch order details
const fetchOrderDetailsSchema = joi.object({
  order_id: joi.number().integer().required(),
});

// cancel order
const cancelOrderSchema = joi.object({
  order_id: joi.number().integer().required(),
});

// order history
const orderHistorySchema = joi.object({
  page: joi.number().integer().optional(),
  limit: joi.number().integer().optional(),
});

const createAddressSchema = joi.object({
  name: joi.string().trim().required(),
  address1: joi.string().trim().required(),
  address2: joi.string().trim().allow("").optional(),
  city: joi.string().required(),
  state: joi.string().required(),
  country: joi.string().required(),
  postal_code: joi.string().trim().required(),
  latitude: joi.number().required(),
  longitude: joi.number().required(),
});

const updateAddressSchema = joi.object({
  address_id: joi.number().integer().required(),
  name: joi.string().trim().optional(),
  address1: joi.string().trim().optional(),
  address2: joi.string().trim().allow("").optional(),
  city: joi.string().required(),
  state: joi.string().required(),
  country: joi.string().required(),
  postal_code: joi.string().trim().optional(),
  latitude: joi.number().optional(),
  longitude: joi.number().optional(),
});

const deleteAddressSchema = joi.object({
  address_id: joi.number().integer().required(),
});

const createCardSchema = joi.object({
  card_name: joi.string().trim().allow("").optional(),
  card_holder_name: joi.string().trim().required(),
  bank: joi.string().trim().allow("").optional(),
  card_type: joi.string().valid("credit", "debit").required(),
  card_number: joi
    .string()
    .trim()
    .pattern(/^\d{13,19}$/)
    .required(),
  exp_at: joi
    .string()
    .trim()
    .pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)
    .required(),
  is_default: joi.number().integer().valid(0, 1).optional(),
});

const deleteCardSchema = joi.object({
  card_detail_id: joi.number().integer().required(),
});
module.exports = {
  changeLocationSchema,
  reportSchema,
  fetchFavouritesSchema,
  addFavouriteSchema,
  fetchMyAdsSchema,
  fetchNotificationSchema,
  fetchAdvertisementSchema,
  editProfileSchema,
  createContactUsSchema,
  createAdvertisementSchema,
  editAdvertisementSchema,
  addAdvertisementMediaSchema,
  removeAdvertisementMediaSchema,
  cartItemSchema,
  createPaymentSchema,
  createOrderSchema,
  fetchOrderDetailsSchema,
  cancelOrderSchema,
  orderHistorySchema,
  deleteAdvertisementSchema,
  createAddressSchema,
  updateAddressSchema,
  deleteAddressSchema,
  createCardSchema,
  deleteCardSchema,
};
