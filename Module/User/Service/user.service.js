const common = require("../../../Common/common");
const repository = require("../Repository/user.repository");
const { responseCode } = require("../../../Constant/constant");

// Update Location
const updateLocation = async (data, userId) => {
  try {
    const { location_name, latitude, longitude } = data;
    const result = await repository.updateLocation(data, userId);
    if (!result) {
      return {
        success: false,
        code: responseCode.ERROR,
        key: "updateLocationFailed",
      };
    }
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "locationUpdatedSuccessfully",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// Home
const home = async (data = {}, user_id) => {
  try {
    let home = {};
    let { location_name, latitude, longitude } = data;

    // if latitude and longitude are not provided, get the location from the database
    if (!latitude || !longitude) {
      const location = await repository.getLocation(user_id);
      if (location.latitude === 0.0 || location.longitude === 0.0)
        return {
          success: false,
          code: responseCode.ERROR,
          key: "pleaseUpdateYourCurrentLocation",
        };
      home.latitude = location.current_latitude;
      home.longitude = location.current_longitude;
      home.location_name = location.location_name;
    } else {
      home.latitude = data.latitude;
      home.longitude = data.longitude;
      home.location_name = data.location_name;
      await updateLocation(data, user_id);
    }

    // get notification counter
    const notificationCounter = await repository.notificationCounter(user_id);
    home.notificationCounter = notificationCounter.notification_count;

    // fetch banner
    const banner = await repository.fetchBanner();
    home.banner = banner;

    // fetch category
    const category = await repository.fetchCategory(1, 2);
    if (!category)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchCategoryFailed",
      };
    home.category = category;

    // fetch advertisement
    const advertisement = await repository.fetchAdvertisement(
      { sort_by: "distance", page: 1, limit: 10 },
      user_id,
    );
    if (!advertisement)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchAdvertisementFailed",
      };
    home.advertisement = advertisement;

    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "homeFetchedSuccessfully",
      data: home,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch category
const fetchCategory = async () => {
  try {
    const category = await repository.fetchCategory();
    if (!category)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchCategoryFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "categoryFetchedSuccessfully",
      data: category,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch advertisement
const fetchAdvertisement = async (data, user_id) => {
  try {
    const advertisement = await repository.fetchAdvertisement(data, user_id);
    const user = await repository.getUserById(user_id);
    if (user.latitude === 0.0 || user.longitude === 0.0)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "pleaseUpdateYourCurrentLocation",
      };
    if (!advertisement)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchAdvertisementFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "advertisementFetchedSuccessfully",
      data: advertisement,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch advertisement details
const fetchAdvertisementDetails = async (advertisement_id, user_id) => {
  try {
    const advertisementDetails = await repository.fetchAdvertisementDetails(
      advertisement_id,
      user_id,
    );
    console.log(advertisementDetails)
    if (!advertisementDetails)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchAdvertisementDetailsFailed",
      };

    const similarOffers = await repository.fetchAdvertisement(
      {
        category_id: advertisementDetails.category_id,
        sub_category_id: advertisementDetails.sub_category_id,
        exclude_id: advertisement_id,
      },
      user_id,
      1,
      5,
    );
    advertisementDetails.similarOffers = similarOffers;

    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "advertisementDetailsFetchedSuccessfully",
      data: advertisementDetails,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// report
const report = async (data, user_id) => {
  try {
    const result = await repository.report(data, user_id);
    if (!result)
      return { success: false, code: responseCode.ERROR, key: "reportFailed" };
    const notification = await repository.insertNotification(
      user_id,
      "report",
      data.advertisement_id,
      "Report submitted successfully",
    );
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "reportedSuccessfully",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch report reasons
const fetchReportReasons = async () => {
  try {
    const reasons = await repository.fetchReportReasons();
    if (!reasons)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchReportReasonsFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "reportReasonsFetchedSuccessfully",
      data: reasons,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch sub categories
const fetchSubCategories = async (data) => {
  try {
    const subCategories = await repository.fetchSubCategories(data);
    if (!subCategories)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchSubCategoriesFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "subCategoriesFetchedSuccessfully",
      data: subCategories,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch attributes
const fetchAttributes = async () => {
  try {
    const attributes = await repository.fetchAttributes();
    if (!attributes)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchAttributesFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "attributesFetchedSuccessfully",
      data: attributes,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch regions
const fetchRegions = async () => {
  try {
    const regions = await repository.fetchRegions();
    if (!regions)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchRegionsFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "regionsFetchedSuccessfully",
      data: regions,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch favourites
const fetchFavourites = async (data = {}, user_id) => {
  try {
    const favourites = await repository.fetchFavourites(data, user_id);
    if (!favourites)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchFavouritesFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "favouritesFetchedSuccessfully",
      data: favourites,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch my ads
const fetchMyAds = async (data = {}, user_id) => {
  try {
    const myAds = await repository.fetchMyAds(data, user_id);
    if (!myAds)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchMyAdsFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "myAdsFetchedSuccessfully",
      data: myAds,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// soft delete profile
const deleteProfile = async (user_id) => {
  try {
    const deleted = await repository.deleteProfile(user_id);
    if (!deleted)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "profileDeleteFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "profileDeletedSuccessfully",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch notifications
const fetchNotifications = async (data = {}, user_id) => {
  try {
    const notifications = await repository.fetchNotifications(data, user_id);
    if (!notifications)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchNotificationsFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "notificationsFetchedSuccessfully",
      data: notifications,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch languages
const fetchLanguages = async () => {
  try {
    const languages = await repository.fetchLanguages();
    if (!languages)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchLanguagesFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "languagesFetchedSuccessfully",
      data: languages,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// edit profile
const editProfile = async (data, user_id) => {
  try {
    const { first_name, last_name, email, country_code, phone, username } =
      data;
    const checkCredential = await repository.checkCredentialForEdit(
      { email, country_code, phone, username },
      user_id,
    );
    if (!checkCredential.success) {
      return {
        success: false,
        code: responseCode.ERROR,
        key: "failed",
        errors: checkCredential.errors,
      };
    }

    const updated = await repository.editProfile(data, user_id);
    if (!updated)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "editProfileFailed",
      };
    const profile = await repository.fetchProfile(user_id);
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "profileUpdatedSuccessfully",
      data: profile,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch about us
const fetchAboutUs = async () => {
  try {
    const aboutUs = await repository.fetchAboutUs();
    if (!aboutUs)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchAboutUsFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "aboutUsFetchedSuccessfully",
      data: aboutUs,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch faq
const fetchFaq = async () => {
  try {
    const faq = await repository.fetchFaq();
    if (!faq)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchFaqFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "faqFetchedSuccessfully",
      data: faq,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch terms and conditions
const fetchTermsAndConditions = async () => {
  try {
    const terms = await repository.fetchTermsAndConditions();
    if (!terms)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchTermsAndConditionsFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "termsAndConditionsFetchedSuccessfully",
      data: terms,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch privacy policy
const fetchPrivacyPolicy = async () => {
  try {
    const privacy = await repository.fetchPrivacyPolicy();
    if (!privacy)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchPrivacyPolicyFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "privacyPolicyFetchedSuccessfully",
      data: privacy,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// create contact us
const createContactUs = async (data, user_id) => {
  try {
    const result = await repository.createContactUs(data, user_id);
    if (!result)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "createContactUsFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "contactUsCreatedSuccessfully",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// create advertisement
const createAdvertisement = async (data, files = [], user_id) => {
  try {
    const media = (files || []).map((file) => ({
      media_type: file.mimetype.startsWith("video") ? "video" : "image",
      media_url: `${file.filename}`,
    }));

    const advertisement_id = await repository.createAdvertisement(
      data,
      media,
      user_id,
    );
    if (!advertisement_id)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "createAdvertisementFailed",
      };
    const notification = await repository.insertNotification(
      user_id,
      "advertisement",
      advertisement_id,
      "Advertisement created successfully",
    );
    const advertisement = await repository.fetchAdvertisementDetails(
      advertisement_id,
      user_id,
    );
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "advertisementCreatedSuccessfully",
      data: advertisement,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// edit advertisement
const editAdvertisement = async (advertisement_id, data, user_id) => {
  try {
    const advertisement = await repository.checkAdvertisementOwnership(
      advertisement_id,
      user_id,
    );
    if (!advertisement)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "advertisementNotFound",
      };

    const result = await repository.editAdvertisement(advertisement_id, data);
    if (!result)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "editAdvertisementFailed",
      };
    const notification = await repository.insertNotification(
      user_id,
      "advertisement",
      advertisement_id,
      "Advertisement updated successfully",
    );
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "advertisementUpdatedSuccessfully",
      data: {},
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// add advertisement media
const addAdvertisementMedia = async (advertisement_id, file, user_id) => {
  try {
    const advertisement = await repository.checkAdvertisementOwnership(
      advertisement_id,
      user_id,
    );
    if (!advertisement)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "advertisementNotFound",
      };

    const media = {
      media_type: file.mimetype.startsWith("video") ? "video" : "image",
      media_url: `${file.filename}`,
    };

    const result = await repository.addAdvertisementMedia(
      advertisement_id,
      media,
    );
    if (!result)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "mediaAddFailed",
      };

    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "mediaAddedSuccessfully",
      data: {},
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// remove advertisement media
const removeAdvertisementMedia = async (
  advertisement_id,
  advertisement_data_id,
  user_id,
) => {
  try {
    const advertisement = await repository.checkAdvertisementOwnership(
      advertisement_id,
      user_id,
    );
    if (!advertisement)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "advertisementNotFound",
      };

    const result = await repository.removeAdvertisementMedia(
      advertisement_id,
      advertisement_data_id,
    );
    if (!result)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "mediaNotFound",
      };

    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "mediaRemovedSuccessfully",
      data: {},
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// delete advertisement
const deleteAdvertisement = async (advertisement_id, user_id) => {
  try {
    const advertisement = await repository.checkAdvertisementOwnership(
      advertisement_id,
      user_id,
    );
    if (!advertisement)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "unauthorizedOwnership",
      };

    const result = await repository.deleteAdvertisement(
      advertisement_id,
      user_id,
    );
    if (!result)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "deleteAdvertisementFailed",
      };

    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "advertisementDeletedSuccessfully",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// add or update cart item
const cartItem = async (data, user_id) => {
  try {
    const { advertisement_id, quantity } = data;

    // check if advertisement exists and fetch its quantity and price and also check if owner is active or not
    const advertisement =
      await repository.fetchAdvertisementForCart(advertisement_id);

    if (!advertisement)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "advertisementNotFound",
      };

    // check is owner buying his own product
    if (advertisement.user_id === user_id)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "cannotBuyOwnProduct",
      };

    const owner = await repository.getUserById(advertisement.user_id);
    if (!owner)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "advertisementNotFound",
      };

    if (quantity > advertisement.qty)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "quantityExceedsStock",
      };

    const result = await repository.cartItem(
      advertisement_id,
      quantity,
      (total_price = Number(advertisement.advertisement_price) * quantity),
      user_id,
    );
    if (!result)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "cartUpdateFailed",
      };

    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "cartUpdatedSuccessfully",
      data: {},
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// create payment
const createPayment = async (data, user_id) => {
  try {
    const paymentData = {
      user_id,
      payment_type: data.payment_type,
      status: data.status,
    };

    if (data.payment_type === "UPI") {
      paymentData.upi_id = data.upi_id;
    }

    if (data.payment_type === "Card") {
      const card = await repository.fetchCard({
        card_detail_id: data.card_detail_id,
        user_id,
      });

      if (!card)
        return {
          success: false,
          code: responseCode.NO_DATA_FOUND,
          key: "cardNotFound",
        };
      paymentData.card_holder_name = card.card_holder_name;
      paymentData.card_name = card.card_name;
      paymentData.card_type = card.card_type;
      paymentData.card_expiry = card.exp_at;
      paymentData.card_number = card.card_number;
      paymentData.bank = card.bank;
    }

    const payment_id = await repository.createPayment(paymentData);
    if (!payment_id)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "paymentCreationFailed",
      };

    const payment = await repository.fetchPaymentById(payment_id, user_id);
    console.log(payment);
    if (!payment)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "paymentNotFound",
      };

    if (payment.card_number) {
      const maskedCard = await common.decrypt_card(payment.card_number);
      payment.card_number =
        maskedCard === "cardDecryptionFailed"
          ? payment.card_number
          : maskedCard;
    }

    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "paymentCreatedSuccessfully",
      data: payment,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// create order
const createOrder = async (data, user_id) => {
  try {
    // fetch user cart
    const cart = await repository.fetchUserCart(user_id);
    if (!cart || cart.length === 0)
      return { success: false, code: responseCode.ERROR, key: "cartEmpty" };
    data.subtotal = 0;
    // check if advertisement exists and fetch its quantity and price for each cart item
    for (const item of cart) {
      const advertisement = await repository.fetchAdvertisementForCart(
        item.advertisement_id,
      );

      if (!advertisement)
        return {
          success: false,
          code: responseCode.NO_DATA_FOUND,
          key: "advertisementNotFound",
        };

      if (advertisement.user_id === user_id)
        return {
          success: false,
          code: responseCode.ERROR,
          key: "cannotBuyOwnProduct",
        };

      // check is owner is active or not
      const owner = await repository.getUserById(advertisement.user_id);
      if (!owner)
        return {
          success: false,
          code: responseCode.NO_DATA_FOUND,
          key: "advertisementNotFound",
        };

      if (item.qty > advertisement.qty)
        return {
          success: false,
          code: responseCode.ERROR,
          key: "quantityExceedsStock",
        };

      item.price = Number(advertisement.advertisement_price);
      item.advertisement_price = Number(advertisement.advertisement_price);
      item.total_price =
        Number(advertisement.advertisement_price) * Number(item.qty);
      item.latitude = Number(advertisement.latitude || 0);
      item.longitude = Number(advertisement.longitude || 0);
      item.discount_id = Number(advertisement.discount_id || 0);
      item.discount_name = advertisement.discount_name || "";
      item.discount_type = advertisement.discount_type || "";
      item.discount_value = Number(advertisement.discount_value || 0);

      data.subtotal += item.total_price;
    }
    const address = await repository.fetchAddress({
      address_id: data.address_id,
      user_id: user_id,
    });
    if (!address || !address.address_id)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "addressNotFound",
      };

    const payment = await repository.fetchPaymentById(data.payment_id, user_id);
    console.log(payment, user_id, data.payment_id);
    if (!payment)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "paymentNotFound",
      };
    const isPaymentAlreadyUsed = await repository.checkPaymentUsed(
      data.payment_id,
    );
    if (isPaymentAlreadyUsed)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "pleaseEnterValidaPayment",
      };

    const tax = await repository.fetchTaxById(data.tax_id);
    if (!tax)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "taxNotFound",
      };

    const deliveryCharge = 50;
    let taxAmount = 0;
    if (tax.value_type === "percentage") {
      taxAmount = (data.subtotal * Number(tax.value || 0)) / 100;
    } else {
      taxAmount = Number(tax.value || 0);
    }
    const totalPrice = data.subtotal + deliveryCharge + taxAmount;

    data.address1 = address.address1;
    data.address2 = address.address2;
    data.name = address.name;
    data.city = address.city;
    data.state = address.state;
    data.country = address.country;
    data.postal_code = address.postal_code;
    data.latitude = address.latitude;
    data.longitude = address.longitude;
    data.tax_type = tax.value_type;
    data.tax_amount = taxAmount;
    data.delivery_charge = deliveryCharge;
    data.total_price = totalPrice;

    const result = await repository.createOrder(data, cart, user_id);
    if (!result)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "orderCreationFailed",
      };
    const notification = await repository.insertNotification(
      user_id,
      "order",
      result,
      "Order placed successfully",
    );
    const orderDetails = await repository.fetchOrderDetails(result, user_id);
    if (orderDetails) {
      orderDetails.tax_name = tax.tax_name;
      orderDetails.tax_value = Number(tax.value || 0);
    }
    if (orderDetails && orderDetails.card_number) {
      const maskedCard = await common.decrypt_card(orderDetails.card_number);
      orderDetails.card_number =
        maskedCard === "cardDecryptionFailed"
          ? orderDetails.card_number
          : maskedCard;
    }
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "orderCreatedSuccessfully",
      data: orderDetails,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch user cart
const fetchCart = async (user_id) => {
  try {
    const cart = await repository.fetchUserCart(user_id);
    if (!cart)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "cartNotFound",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "cartFetchedSuccessfully",
      data: cart,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// fetch order details
const fetchOrderDetails = async (order_id, user_id) => {
  try {
    const orderDetails = await repository.fetchOrderDetails(order_id, user_id);
    if (orderDetails && orderDetails.user_id !== user_id)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "unauthorizedAccess",
      };

    if (!orderDetails || !orderDetails.order_id)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "orderNotFound",
      };

    if (orderDetails && orderDetails.card_number) {
      const maskedCard = await common.decrypt_card(orderDetails.card_number);
      orderDetails.card_number =
        maskedCard === "cardDecryptionFailed"
          ? orderDetails.card_number
          : maskedCard;
    }

    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "orderDetailsFetchedSuccessfully",
      data: orderDetails,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// cancel order
const cancelOrder = async (order_id, user_id) => {
  try {
    const order = await repository.checkOrderOwnership(order_id, user_id);
    if (!order)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "unauthorizedOwnership",
      };

    const status = await repository.fetchLatestOrderStatus(order_id);
    if (!status)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "orderNotFound",
      };

    if (
      status.order_status === "cancelled" ||
      status.order_status === "returned"
    )
      return {
        success: false,
        code: responseCode.ERROR,
        key: "orderCannotBeCancelled",
      };

    const result = await repository.cancelOrder(order_id, user_id);
    if (!result)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "orderCancelFailed",
      };
    const notification = await repository.insertNotification(
      user_id,
      "order",
      order_id,
      "Order cancelled successfully",
    );
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "orderCancelledSuccessfully",
      data: {},
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// order history
const orderHistory = async (data = {}, user_id) => {
  try {
    const history = await repository.orderHistory(data, user_id);
    if (!history)
      return {
        success: false,
        code: responseCode.ERROR,
        key: "fetchOrderHistoryFailed",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "orderHistoryFetchedSuccessfully",
      data: history,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// Fetch Addresses
const fetchAddresses = async (data) => {
  try {
    const addresses = await repository.fetchAddresses(data);
    if (!addresses.length) return { success: false, key: "noAddressFound" };
    return { success: true, key: "addressFound", address: addresses };
  } catch (error) {
    console.log(error);
    return { success: false, key: "somethingWentWrong" };
  }
};

// Create Address
const createAddress = async (data) => {
  try {
    // Check if this is the first address
    const addressCount = await repository.countUserAddresses(data.user_id);
    const is_default = addressCount === 0 ? 1 : 0;

    const address = await repository.createAddress({
      ...data,
      is_default,
    });

    if (!address) return { success: false, key: "addressCreationFailed" };
    const addressData = await repository.fetchAddress({
      address_id: address,
      user_id: data.user_id,
    });

    return { success: true, key: "addressCreated", address: addressData };
  } catch (error) {
    console.log(error);
    return { success: false, key: "somethingWentWrong" };
  }
};

// Update address
const updateAddress = async (data) => {
  try {
    // Is address exists
    const is_addressExist = await repository.fetchAddress({
      address_id: data.address_id,
      user_id: data.user_id,
    });
    if (!is_addressExist) return { success: false, key: "addressNotFound" };

    const object = {};

    if (data.name) object.name = data.name;
    if (data.address1) object.address1 = data.address1;
    if (data.address2) object.address2 = data.address2;
    if (data.city_id) object.city_id = data.city_id;
    if (data.postal_code) object.postal_code = data.postal_code;
    if (data.latitude) object.latitude = data.latitude;
    if (data.longitude) object.longitude = data.longitude;

    // Handle setting as default address
    if (data.is_default === 1) {
      await repository.setDefaultAddress(data.address_id, data.user_id);
    }

    const updatedAddress = await repository.updateAddress(
      object,
      data.address_id,
      data.user_id,
    );

    return { success: true, key: "addressUpdated", address: updatedAddress };
  } catch (error) {
    console.log(error);
    return { success: false, key: "somethingWentWrong" };
  }
};

// Delete address
const deleteAddress = async (data) => {
  try {
    // Is address exists
    const is_addressExist = await repository.fetchAddress({
      address_id: data.address_id,
      user_id: data.user_id,
    });
    if (!is_addressExist) return { success: false, key: "addressNotFound" };

    const address = await repository.deleteAddress(data);

    if (!address) return { success: false, key: "addressDeletionFailed" };

    return { success: true, key: "addressDeleted" };
  } catch (error) {
    console.log(error);
    return { success: false, key: "somethingWentWrong" };
  }
};

// Fetch Cards
const fetchCards = async (data) => {
  try {
    const cards = await repository.fetchCards(data);

    if (!cards.length) return { success: false, key: "noCardFound" };

    const cardList = await Promise.all(
      cards.map(async (card) => ({
        ...card,
        card_number: await common.decrypt_card(card.card_number),
      })),
    );
    return { success: true, key: "cardFound", card: cardList };
  } catch (error) {
    console.log(error);
    return { success: false, key: "somethingWentWrong" };
  }
};

// Create Card
const createCard = async (data) => {
  try {
    const encryptedCardNumber = await common.encrypt_card(data.card_number);
    if (encryptedCardNumber === "cardEncryptionFailed") {
      return { success: false, key: "cardEncryptionFailed" };
    }

    const card = await repository.createCard({
      ...data,
      card_number: encryptedCardNumber,
    });

    if (!card) return { success: false, key: "cardCreationFailed" };

    const cardData = await repository.fetchCard({
      card_detail_id: card,
      user_id: data.user_id,
    });

    if (!cardData) return { success: false, key: "cardNotFound" };

    cardData.card_number = await common.decrypt_card(cardData.card_number);

    return { success: true, key: "cardCreated", card: cardData };
  } catch (error) {
    console.log(error);
    return { success: false, key: "somethingWentWrong" };
  }
};

// Delete Card
const deleteCard = async (data) => {
  try {
    const isCardExist = await repository.fetchCard(data);
    if (!isCardExist) return { success: false, key: "cardNotFound" };

    const card = await repository.deleteCard(data);

    if (!card) return { success: false, key: "cardDeletionFailed" };

    return { success: true, key: "cardDeleted" };
  } catch (error) {
    console.log(error);
    return { success: false, key: "somethingWentWrong" };
  }
};

// Search History
const fetchSearchHistory = async (user_id) => {
  try {
    const history = await repository.fetchSearchHistory(user_id);
    if (!history.length)
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "searchHistoryNotFound",
      };
    return {
      success: true,
      code: responseCode.SUCCESS,
      key: "searchHistoryFetchedSuccessfully",
      data: history,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};

// Add Favourites
const addFavourite = async (data, user_id) => {
  try {
    const { advertisement_id } = data;

    const advertisement =
      await repository.fetchAdvertisementForCart(advertisement_id);
    if (!advertisement) {
      return {
        success: false,
        code: responseCode.NO_DATA_FOUND,
        key: "advertisementNotFound",
      };
    }

    const result = await repository.addFavourite(advertisement_id, user_id);
    if (!result) {
      return {
        success: false,
        code: responseCode.ERROR,
        key: "addFavouriteFailed",
      };
    }

    return {
      success: true,
      code: responseCode.SUCCESS,
      key: result === "added" ? "addedToFavourites" : "removedFromFavourites",
      data: {},
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      code: responseCode.INTERNAL_SERVER_ERROR,
      key: "somethingWentWrong",
    };
  }
};
module.exports = {
  fetchSearchHistory,
  addFavourite,
  fetchAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
  fetchCards,
  createCard,
  deleteCard,
  updateLocation,
  home,
  fetchCategory,
  fetchAdvertisement,
  fetchAdvertisementDetails,
  report,
  fetchReportReasons,
  fetchSubCategories,
  fetchAttributes,
  fetchRegions,
  fetchFavourites,
  fetchMyAds,
  deleteProfile,
  fetchNotifications,
  fetchLanguages,
  editProfile,
  fetchAboutUs,
  fetchFaq,
  fetchTermsAndConditions,
  fetchPrivacyPolicy,
  createContactUs,
  createAdvertisement,
  editAdvertisement,
  addAdvertisementMedia,
  removeAdvertisementMedia,
  deleteAdvertisement,
  cartItem,
  createPayment,
  createOrder,
  fetchCart,
  fetchOrderDetails,
  cancelOrder,
  orderHistory,
};
