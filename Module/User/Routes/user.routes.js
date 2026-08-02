const express = require("express");
const router = express.Router();
const controller = require("../Controller/user.controller");
const common = require("../../../Common/common");
const validator = require("../Validator/user.validator");

// Update Location
router.post(
  "/updateLocation",
  common.validate(validator.changeLocationSchema),
  controller.updateLocation,
);

// Home
router.post("/home", controller.home);

// fetch category
router.get("/fetchCategory", controller.fetchCategory);

// fetch advertisement
router.post(
  "/fetchAdvertisement",
  common.validate(validator.fetchAdvertisementSchema),
  controller.fetchAdvertisement,
);

// fetch advertisement details
router.get(
  "/fetchAdvertisementDetails/:advertisement_id",
  controller.fetchAdvertisementDetails,
);

// report
router.post(
  "/report",
  common.validate(validator.reportSchema),
  controller.report,
);

// fetch report reasons
router.get("/reportReasons", controller.fetchReportReasons);

// fetch sub categories
router.get("/fetchSubCategories", controller.fetchSubCategories);

// fetch attributes
router.get("/fetchAttributes", controller.fetchAttributes);

// fetch regions
router.get("/fetchRegions", controller.fetchRegions);

// fetch favourites
router.post(
  "/fetchFavourites",
  common.validate(validator.fetchFavouritesSchema),
  controller.fetchFavourites,
);

// fetch my ads
router.post(
  "/fetchMyAds",
  common.validate(validator.fetchMyAdsSchema),
  controller.fetchMyAds,
);

// soft delete profile
router.delete("/deleteProfile", controller.deleteProfile);

// fetch notifications
router.post(
  "/notifications",
  common.validate(validator.fetchNotificationSchema),
  controller.fetchNotifications,
);

// fetch languages
router.get("/languages", controller.fetchLanguages);

// edit profile
router.put(
  "/editProfile",
  common.validate(validator.editProfileSchema),
  controller.editProfile,
);

// fetch about us
router.get("/aboutUs", controller.fetchAboutUs);

// fetch faq
router.get("/faq", controller.fetchFaq);

// fetch terms and conditions
router.get("/termsAndConditions", controller.fetchTermsAndConditions);

// fetch privacy policy
router.get("/privacyPolicy", controller.fetchPrivacyPolicy);

// create contact us
router.post(
  "/contactUs",
  common.validate(validator.createContactUsSchema),
  controller.createContactUs,
);

// create advertisement
router.post("/createAdvertisement", controller.createAdvertisement);

// edit advertisement
router.put(
  "/editAdvertisement",
  common.validate(validator.editAdvertisementSchema),
  controller.editAdvertisement,
);

// add advertisement media
router.post("/advertisementMedia/add", controller.addAdvertisementMedia);

// remove advertisement media
router.delete(
  "/advertisementMedia/remove",
  common.validate(validator.removeAdvertisementMediaSchema),
  controller.removeAdvertisementMedia,
);

// delete advertisement
router.delete(
  "/deleteAdvertisement",
  common.validate(validator.deleteAdvertisementSchema),
  controller.deleteAdvertisement,
);

// add or update cart items
router.post(
  "/cartItem",
  common.validate(validator.cartItemSchema),
  controller.cartItem,
);
// fetch user cart
router.get("/cart", controller.fetchCart);

// create payment
router.post(
  "/payment",
  common.validate(validator.createPaymentSchema),
  controller.createPayment,
);

// create order
router.post(
  "/order",
  common.validate(validator.createOrderSchema),
  controller.createOrder,
);

// cancel order
router.post(
  "/order/cancel",
  common.validate(validator.cancelOrderSchema),
  controller.cancelOrder,
);

// fetch order details
router.get("/order/:order_id", controller.fetchOrderDetails);

// order history
router.post(
  "/orderHistory",
  common.validate(validator.orderHistorySchema),
  controller.orderHistory,
);

// Fetch user addresses
router.get("/address", controller.fetchAddresses);

// Add Address
router.post(
  "/address",
  common.validate(validator.createAddressSchema),
  controller.createAddress,
);

// Update Address
router.put(
  "/address",
  common.validate(validator.updateAddressSchema),
  controller.updateAddress,
);

// Delete Address
router.delete(
  "/address",
  common.validate(validator.deleteAddressSchema),
  controller.deleteAddress,
);

// Add Card
router.post(
  "/card",
  common.validate(validator.createCardSchema),
  controller.createCard,
);

// Delete Card
router.delete(
  "/card",
  common.validate(validator.deleteCardSchema),
  controller.deleteCard,
);

// Fetch Cards
router.get("/cards", controller.fetchCards);

// Search History
router.get("/searchHistory", controller.fetchSearchHistory);

// Add favourite
router.post(
  "/wishlist",
  common.validate(validator.addFavouriteSchema),
  controller.addFavourite,
);
module.exports = router;
