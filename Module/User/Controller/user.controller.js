const common = require("../../../Common/common");
const { sendResponse } = require("../../../Common/Middleware/middleware");
const upload = require("../../../Common/Middleware/upload");
const { responseCode, statusCode } = require("../../../Constant/constant");
const service = require("../Service/user.service");
const validator = require("../Validator/user.validator");

// Update Location
const updateLocation = async (req, res) => {
  try {
    // console.log("aaya toh ayo");
    const result = await service.updateLocation(req.body, req.user.user_id);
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
      statusCode.INTERNAL_SERVER_ERROR,
      responseCode.ERROR,
      { key: "internalServerError" },
      {},
    );
  }
};

// Home
const home = async (req, res) => {
  try {
    const home = await service.home(req.body, req.user.user_id);

    if (!home.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        home.code,
        { key: home.key },
        home.errors,
      );
      return;
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      home.code,
      { key: home.key },
      home.data,
    );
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

// fetch category
const fetchCategory = async (req, res) => {
  try {
    const category = await service.fetchCategory();
    if (!category.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        category.code,
        { key: category.key },
        category.errors,
      );
      return;
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      category.code,
      { key: category.key },
      category.data,
    );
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

// fetch advertisement
const fetchAdvertisement = async (req, res) => {
  try {
    const advertisement = await service.fetchAdvertisement(
      req.body,
      req.user.user_id,
    );
    if (!advertisement.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        advertisement.code,
        { key: advertisement.key },
        advertisement.errors,
      );
      return;
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      advertisement.code,
      { key: advertisement.key },
      advertisement.data,
    );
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

// fetch advertisement details
const fetchAdvertisementDetails = async (req, res) => {
  try {
    const advertisementDetails = await service.fetchAdvertisementDetails(
      req.params.advertisement_id,
      req.user.user_id,
    );
    if (!advertisementDetails.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        advertisementDetails.code,
        { key: advertisementDetails.key },
        advertisementDetails.errors,
      );
      return;
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      advertisementDetails.code,
      { key: advertisementDetails.key },
      advertisementDetails.data,
    );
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

// report
const report = async (req, res) => {
  try {
    const result = await service.report(req.body, req.user.user_id);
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
      statusCode.INTERNAL_SERVER_ERROR,
      responseCode.ERROR,
      { key: "internalServerError" },
      {},
    );
  }
};

// fetch report reasons
const fetchReportReasons = async (req, res) => {
  try {
    const result = await service.fetchReportReasons();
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// fetch sub categories
const fetchSubCategories = async (req, res) => {
  try {
    const { category_id } = req.query;
    const result = await service.fetchSubCategories(category_id);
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// fetch attributes
const fetchAttributes = async (req, res) => {
  try {
    const result = await service.fetchAttributes();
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// fetch regions
const fetchRegions = async (req, res) => {
  try {
    const result = await service.fetchRegions();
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// fetch favourites
const fetchFavourites = async (req, res) => {
  try {
    const result = await service.fetchFavourites(req.body, req.user.user_id);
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// fetch my ads
const fetchMyAds = async (req, res) => {
  try {
    const result = await service.fetchMyAds(req.body, req.user.user_id);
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// profile
const deleteProfile = async (req, res) => {
  try {
    const result = await service.deleteProfile(req.user.user_id);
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      {},
    );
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

// fetch notifications
const fetchNotifications = async (req, res) => {
  try {
    const result = await service.fetchNotifications(req.body, req.user.user_id);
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// fetch languages
const fetchLanguages = async (req, res) => {
  try {
    const result = await service.fetchLanguages();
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// edit profile
const editProfile = async (req, res) => {
  try {
    const result = await service.editProfile(req.body, req.user.user_id);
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// fetch about us
const fetchAboutUs = async (req, res) => {
  try {
    const result = await service.fetchAboutUs();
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// fetch faq
const fetchFaq = async (req, res) => {
  try {
    const result = await service.fetchFaq();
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// fetch terms and conditions
const fetchTermsAndConditions = async (req, res) => {
  try {
    const result = await service.fetchTermsAndConditions();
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// fetch privacy policy
const fetchPrivacyPolicy = async (req, res) => {
  try {
    const result = await service.fetchPrivacyPolicy();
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// create contact us
const createContactUs = async (req, res) => {
  try {
    const result = await service.createContactUs(req.body, req.user.user_id);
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      {},
    );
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

// create advertisement
const createAdvertisement = async (req, res) => {
  const uploadFile = upload.advertisementUpload.array("media", 10);
  uploadFile(req, res, async function (err) {
    if (err) {
      console.log(err);
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        responseCode.ERROR,
        { key: err.message || "mediaUploadFailed" },
        {},
      );

      return;
    }

    const { error } = validator.createAdvertisementSchema.validate(req.body, {
      abortEarly: false,
    });
    if (error) {
      const errors = Object.fromEntries(
        error.details.map((item) => [item.path[0], item.message]),
      );
      return res.status(200).send({
        code: responseCode.VALIDATION_ERROR,
        message: "validationFailed",
        errors: errors,
      });
    }

    try {
      const result = await service.createAdvertisement(
        req.body,
        req.files,
        req.user.user_id,
      );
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
      }
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.data,
      );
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
  });
};

// edit advertisement
const editAdvertisement = async (req, res) => {
  try {
    const result = await service.editAdvertisement(
      req.body.advertisement_id,
      req.body,
      req.user.user_id,
    );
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// add advertisement media
const addAdvertisementMedia = async (req, res) => {
  const uploadFile = upload.advertisementUpload.single("media");
  uploadFile(req, res, async function (err) {
    if (err) {
      console.log(err);
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        responseCode.ERROR,
        { key: err.message || "mediaUploadFailed" },
        {},
      );
      return;
    }

    const { error } = validator.addAdvertisementMediaSchema.validate(req.body, {
      abortEarly: false,
    });
    if (error) {
      const errors = Object.fromEntries(
        error.details.map((item) => [item.path[0], item.message]),
      );
      return res.status(200).send({
        code: responseCode.VALIDATION_ERROR,
        message: "validationFailed",
        errors: errors,
      });
    }

    if (!req.file) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        responseCode.ERROR,
        { key: "mediaUploadFailed" },
        {},
      );
      return;
    }

    try {
      const result = await service.addAdvertisementMedia(
        req.body.advertisement_id,
        req.file,
        req.user.user_id,
      );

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
      }
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.data,
      );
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
  });
};

// remove advertisement media
const removeAdvertisementMedia = async (req, res) => {
  try {
    const result = await service.removeAdvertisementMedia(
      req.body.advertisement_id,
      req.body.advertisement_data_id,
      req.user.user_id,
    );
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// delete advertisement
const deleteAdvertisement = async (req, res) => {
  try {
    const result = await service.deleteAdvertisement(
      req.body.advertisement_id,
      req.user.user_id,
    );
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      {},
    );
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

// add or update cart item
const cartItem = async (req, res) => {
  try {
    const result = await service.cartItem(req.body, req.user.user_id);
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// fetch user cart
const fetchCart = async (req, res) => {
  try {
    const result = await service.fetchCart(req.user.user_id);
    if (!result.success)
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.errors,
      );
    else
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.data,
      );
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

// create payment
const createPayment = async (req, res) => {
  try {
    const result = await service.createPayment(req.body, req.user.user_id);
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// create order
const createOrder = async (req, res) => {
  try {
    const result = await service.createOrder(req.body, req.user.user_id);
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// cancel order
const cancelOrder = async (req, res) => {
  try {
    const result = await service.cancelOrder(
      req.body.order_id,
      req.user.user_id,
    );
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// fetch order details
const fetchOrderDetails = async (req, res) => {
  try {
    const result = await service.fetchOrderDetails(
      Number(req.params.order_id),
      req.user.user_id,
    );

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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// order history
const orderHistory = async (req, res) => {
  try {
    const result = await service.orderHistory(req.body, req.user.user_id);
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
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// Fetch addresses
const fetchAddresses = async (req, res) => {
  try {
    const addresses = await service.fetchAddresses({
      user_id: req.user.user_id,
      ...req.query,
    });
    if (addresses.key === "noAddressFound")
      sendResponse(
        req,
        res,
        200,
        responseCode.NO_DATA_FOUND,
        { key: "noAddressFound" },
        {},
      );
    else if (!addresses.success)
      sendResponse(
        req,
        res,
        400,
        responseCode.ERROR,
        { key: addresses.key },
        {},
      );
    else
      sendResponse(
        req,
        res,
        200,
        responseCode.SUCCESS,
        { key: "addressFound" },
        addresses.address,
      );
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      400,
      responseCode.ERROR,
      { key: "somethingWentWrong" },
      {},
    );
  }
};

// Create address
const createAddress = async (req, res) => {
  try {
    const address = await service.createAddress({
      ...req.body,
      user_id: req.user.user_id,
    });

    if (address.key === "invalidAddressData")
      sendResponse(
        req,
        res,
        200,
        responseCode.NO_DATA_FOUND,
        { key: "invalidAddressData" },
        {},
      );
    else if (!address.success)
      sendResponse(req, res, 400, responseCode.ERROR, { key: address.key }, {});
    else
      sendResponse(
        req,
        res,
        200,
        responseCode.SUCCESS,
        { key: "addressCreated" },
        address.address,
      );
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      400,
      responseCode.ERROR,
      { key: "somethingWentWrong" },
      {},
    );
  }
};

// Update address
const updateAddress = async (req, res) => {
  try {
    const address = await service.updateAddress({
      ...req.body,
      user_id: req.user.user_id,
    });

    if (address.key === "addressNotFound")
      sendResponse(
        req,
        res,
        200,
        responseCode.NO_DATA_FOUND,
        { key: "addressNotFound" },
        {},
      );
    else if (address.key === "invalidAddressData")
      sendResponse(
        req,
        res,
        200,
        responseCode.ERROR,
        { key: "invalidAddressData" },
        {},
      );
    else if (!address.success)
      sendResponse(req, res, 400, responseCode.ERROR, { key: address.key }, {});
    else
      sendResponse(
        req,
        res,
        200,
        responseCode.SUCCESS,
        { key: "addressUpdated" },
        address.address,
      );
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      400,
      responseCode.ERROR,
      { key: "somethingWentWrong" },
      {},
    );
  }
};

// Delete address
const deleteAddress = async (req, res) => {
  try {
    const address = await service.deleteAddress({
      ...req.body,
      user_id: req.user.user_id,
    });

    if (address.key === "addressNotFound")
      sendResponse(
        req,
        res,
        200,
        responseCode.NO_DATA_FOUND,
        { key: "addressNotFound" },
        {},
      );
    else if (!address.success)
      sendResponse(req, res, 400, responseCode.ERROR, { key: address.key }, {});
    else
      sendResponse(
        req,
        res,
        200,
        responseCode.SUCCESS,
        { key: "addressDeleted" },
        {},
      );
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      400,
      responseCode.ERROR,
      { key: "somethingWentWrong" },
      {},
    );
  }
};

// Fetch cards
const fetchCards = async (req, res) => {
  try {
    const cards = await service.fetchCards({
      user_id: req.user.user_id,
      ...req.query,
    });

    if (cards.key === "noCardFound")
      sendResponse(
        req,
        res,
        200,
        responseCode.NO_DATA_FOUND,
        { key: "noCardFound" },
        {},
      );
    else if (!cards.success)
      sendResponse(req, res, 400, responseCode.ERROR, { key: cards.key }, {});
    else console.log(cards.card);
    sendResponse(
      req,
      res,
      200,
      responseCode.SUCCESS,
      { key: "cardFound" },
      cards.card,
    );
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      400,
      responseCode.ERROR,
      { key: "somethingWentWrong" },
      {},
    );
  }
};

// Create card
const createCard = async (req, res) => {
  try {
    const card = await service.createCard({
      ...req.body,
      user_id: req.user.user_id,
    });

    if (card.key === "invalidCardData")
      sendResponse(
        req,
        res,
        200,
        responseCode.NO_DATA_FOUND,
        { key: "invalidCardData" },
        {},
      );
    else if (!card.success)
      sendResponse(req, res, 400, responseCode.ERROR, { key: card.key }, {});
    else
      sendResponse(
        req,
        res,
        200,
        responseCode.SUCCESS,
        { key: "cardCreated" },
        card.card,
      );
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      400,
      responseCode.ERROR,
      { key: "somethingWentWrong" },
      {},
    );
  }
};

// Delete card
const deleteCard = async (req, res) => {
  try {
    const card = await service.deleteCard({
      ...req.body,
      user_id: req.user.user_id,
    });

    if (card.key === "cardNotFound")
      sendResponse(
        req,
        res,
        200,
        responseCode.NO_DATA_FOUND,
        { key: "cardNotFound" },
        {},
      );
    else if (!card.success)
      sendResponse(req, res, 400, responseCode.ERROR, { key: card.key }, {});
    else
      sendResponse(
        req,
        res,
        200,
        responseCode.SUCCESS,
        { key: "cardDeleted" },
        {},
      );
  } catch (error) {
    console.log(error);
    sendResponse(
      req,
      res,
      400,
      responseCode.ERROR,
      { key: "somethingWentWrong" },
      {},
    );
  }
};

// Search History
const fetchSearchHistory = async (req, res) => {
  try {
    const result = await service.fetchSearchHistory(req.user.user_id);
    if (!result.success)
      return sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.errors,
      );
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data,
    );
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

// Add Favourites
const addFavourite = async (req, res) => {
  try {
    const result = await service.addFavourite(req.body, req.user.user_id);
    if (!result.success) {
      sendResponse(
        req,
        res,
        statusCode.SUCCESS,
        result.code,
        { key: result.key },
        result.errors || {},
      );
      return;
    }
    sendResponse(
      req,
      res,
      statusCode.SUCCESS,
      result.code,
      { key: result.key },
      result.data || {},
    );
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
  fetchSearchHistory,
  addFavourite,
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
  cancelOrder,
  fetchCart,
  fetchOrderDetails,
  orderHistory,
  fetchAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
  createCard,
  deleteCard,
  fetchCards,
};
