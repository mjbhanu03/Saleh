const conn = require("../../../Config/db");

// get user by id
const getUserById = async (userId) => {
  const [[query]] = await conn.query(
    `select current_latitude, current_longitude from tbl_user where user_id=? and is_deleted=0 and is_active=1 and is_verified=1`,
    [userId],
  );
  return query;
};

// Update Location
const updateLocation = async (data, userId) => {
  const { location_name, latitude, longitude } = data;
  const [query] = await conn.query(
    `update tbl_user set location_name=?, current_latitude=?, current_longitude=? where user_id=?`,
    [location_name, latitude, longitude, userId],
  );
  console.log(location_name, latitude, longitude, userId);
  return query.affectedRows;
};

// get Location
const getLocation = async (userId) => {
  const [[query]] = await conn.query(
    `select location_name, current_latitude, current_longitude from tbl_user where user_id=? and is_deleted=0 and is_active=1 and is_verified=1`,
    [userId],
  );
  console.log(userId);
  return query;
};

// notification counter
const notificationCounter = async (userId) => {
  const [[query]] = await conn.query(
    `select count(*) as notification_count from tbl_notification where user_id=? and is_read=0 and is_deleted=0 and is_active=1`,
    [userId],
  );
  return query;
};

// fetch category
const fetchCategory = async (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  const [query] = await conn.query(
    `select category_id, cate_name, image_url from tbl_category where parent_id is null and is_deleted=0 and is_active=1 limit ?, ?`,
    [offset, limit],
  );
  return query;
};

// fetch banner
const fetchBanner = async () => {
  const [query] = await conn.query(
    `select banner_id, image_url from tbl_banner where is_deleted=0 and is_active=1`,
  );
  return query;
};

// fetch advertisement
const fetchAdvertisement = async (data, user_id = null) => {
  data = data || {};
  page = data.page || 1;
  limit = data.limit || 10;

  let conditions = ["adv.is_deleted=0", "adv.is_active=1"];
  let params = [user_id];
  let query = `select adv.advertisement_id, adv.title, adv.description, adv.created_at, adv.city,
  adv.price as advertisement_price,
  ifnull(disc.discount_id, 0) as discount_id,
  ifnull(disc.discount_name, '') as discount_name,
  ifnull(disc.amount_type, '') as discount_type,
  ifnull(disc.amount, 0) as discount_value,
  cat.category_id as category_id, cat.cate_name as category_name, sub_cat.category_id as sub_category_id, sub_cat.cate_name as sub_category_name, 

  (select json_arrayagg(json_object('media_type', media_type, 'media_url', media_url)) as advertisement_media
  from tbl_advertisement_data adv_data 
  where adv_data.advertisement_id = adv.advertisement_id and adv_data.is_deleted=0 and adv_data.is_active=1) as media,
  
  ifnull((select 1 from tbl_wishlist w where w.user_id=? and w.advertisement_id=adv.advertisement_id and w.is_delete=0 and w.is_active=1), 0) as is_wishlisted

  from tbl_advertisement adv
  left join tbl_category sub_cat on sub_cat.category_id = adv.sub_category_id 
  left join tbl_category cat on cat.category_id = sub_cat.parent_id
  left join tbl_advertisement_discount ad on ad.advertisement_id = adv.advertisement_id and ad.is_active=1 and ad.is_deleted=0
  left join tbl_discount disc on disc.discount_id = ad.discount_id and disc.is_active=1 and disc.is_delete=0
  `;

  if (data.category_id)
    conditions.push(`cat.category_id = ?`) && params.push(data.category_id);
  if (data.sub_category_id)
    conditions.push(`adv.sub_category_id = ?`) &&
      params.push(data.sub_category_id);
  if (data.attribute_id)
    conditions.push(`adv.attribute_id = ?`) && params.push(data.attribute_id);
  if (data.region) conditions.push(`adv.city = ?`) && params.push(data.region);
  if (data.exclude_id)
    conditions.push(`adv.advertisement_id != ?`) &&
      params.push(data.exclude_id);
  if (data.search) {
    const [searchQuery] = await conn.query(
      `Insert into tbl_search_history(user_id, query) values(?, ?)`,
      [user_id, data.search],
    );
    conditions.push(`(adv.title like ? or adv.description like ?)`) &&
      params.push(`%${data.search}%`, `%${data.search}%`);
  }
  if (conditions.length) query += ` where ` + conditions.join(" and ");
  if (data.sort_by) {
    if (data.sort_by === "categoryAtoZ") query += ` order by category_name asc`;
    else if (data.sort_by === "categoryZtoA")
      query += ` order by category_name desc`;
    else if (data.sort_by === "subCategoryAtoZ")
      query += ` order by sub_category_name asc`;
    else if (data.sort_by === "subCategoryZtoA")
      query += ` order by sub_category_name desc`;
    else if (data.sort_by === "distance") {
      let user = await getUserById(user_id);
      query += ` order by (6371 * acos(cos(radians(?)) * cos(radians(adv.latitude)) * cos(radians(adv.longitude) - radians(?)) + sin(radians(?)) * sin(radians(adv.latitude)))) asc`;
      params.push(
        user.current_latitude,
        user.current_longitude,
        user.current_latitude,
      );
    }
  }
  query += ` limit ?, ?`;
  params.push((page - 1) * limit, limit);
  const [rows] = await conn.query(query, params);
  return rows;
};

// fetch advertisement details
const fetchAdvertisementDetails = async (advertisement_id, user_id = null) => {
  const [[query]] = await conn.query(
    `select adv.advertisement_id, adv.created_at, adv.price as advertisement_price,
    ifnull(disc.discount_id, 0) as discount_id,
    ifnull(disc.discount_name, '') as discount_name,
    ifnull(disc.amount_type, '') as discount_type,
    ifnull(disc.amount, 0) as discount_value,
    adv.title, cat.category_id as category_id, cat.cate_name as category_name, sub_cat.category_id as sub_category_id, sub_cat.cate_name as sub_category_name, adv.description, adv.additional_info, adv.extra_info,  adv.city, adv.latitude, adv.longitude, owner.user_id, owner.first_name, owner.last_name, owner.profile_pic, owner.email, owner.country_code, owner.phone,
    ifnull((select 1 from tbl_wishlist w where w.user_id=? and w.advertisement_id=adv.advertisement_id and w.is_delete=0 and w.is_active=1), 0) as is_wishlisted
    from tbl_advertisement adv
    left join tbl_user owner on owner.user_id = adv.user_id
    left join tbl_category sub_cat on sub_cat.category_id = adv.sub_category_id
    left join tbl_category cat on cat.category_id = sub_cat.parent_id
    left join tbl_advertisement_discount ad on ad.advertisement_id = adv.advertisement_id and ad.is_active=1 and ad.is_deleted=0
    left join tbl_discount disc on disc.discount_id = ad.discount_id and disc.is_active=1 and disc.is_delete=0
    where adv.advertisement_id = ? and adv.is_deleted=0 and adv.is_active=1`,
    [user_id, advertisement_id],
  );
  const [media] = await conn.query(
    `select media_type, media_url from tbl_advertisement_data where advertisement_id = ? and is_deleted=0 and is_active=1`,
    [advertisement_id],
  );
  query.media = media;

  return query;
};

// report
const report = async (data, user_id) => {
  const { advertisement_id, reason_id, description } = data;
  let obj = { user_id, advertisement_id, reason_id };
  if (reason_id === 6) obj.description = description; // if reason is 'other' then only save description
  const [query] = await conn.query(`insert into tbl_report set ?`, [obj]);
  return query.affectedRows;
};

// fetch report reasons
const fetchReportReasons = async () => {
  const [query] = await conn.query(
    `select return_reason_id, description from tbl_report_reasons where is_active=1 and is_delete=0`,
  );
  return query;
};

// fetch sub categories
const fetchSubCategories = async (data) => {
  data = data ?? 1;
  let params = [];
  let query = `select category_id, cate_name, image_url, parent_id from tbl_category where parent_id is not null and is_deleted=0 and is_active=1`;
  if (data) {
    query += ` and parent_id = ?`;
    params.push(data);
  }
  const [rows] = await conn.query(query, params);
  return rows;
};

// fetch attributes
const fetchAttributes = async () => {
  const [query] = await conn.query(
    `select adv.attribute_id, attr.name as attribute_name
    from tbl_advertisement adv
    left join tbl_attribute attr on attr.attribute_id = adv.attribute_id
    where adv.is_deleted=0 and adv.is_active=1
    group by adv.attribute_id, attr.name`,
  );
  return query;
};

// fetch regions
const fetchRegions = async () => {
  const [query] = await conn.query(
    `select city from tbl_advertisement where is_deleted=0 and is_active=1 group by city`,
  );
  return query;
};

// fetch favourites
const fetchFavourites = async (data = {}, user_id) => {
  let page = data.page || 1;
  let limit = data.limit || 10;
  let offset = (page - 1) * limit;

  const [query] = await conn.query(
    `select adv.advertisement_id, adv.title, adv.description, adv.created_at, adv.city,
    adv.price as advertisement_price,
    ifnull(disc.discount_id, 0) as discount_id,
    ifnull(disc.discount_name, '') as discount_name,
    ifnull(disc.amount_type, '') as discount_type,
    ifnull(disc.amount, 0) as discount_value,
    cat.category_id as category_id, cat.cate_name as category_name, sub_cat.category_id as sub_category_id, sub_cat.cate_name as sub_category_name,

    (select json_arrayagg(json_object('media_type', media_type, 'media_url', media_url)) as advertisement_media
    from tbl_advertisement_data adv_data
    where adv_data.advertisement_id = adv.advertisement_id and adv_data.is_deleted=0 and adv_data.is_active=1) as media,

    1 as is_wishlisted

    from tbl_wishlist w
    left join tbl_advertisement adv on adv.advertisement_id = w.advertisement_id
    left join tbl_category sub_cat on sub_cat.category_id = adv.sub_category_id
    left join tbl_category cat on cat.category_id = sub_cat.parent_id
    left join tbl_advertisement_discount ad on ad.advertisement_id = adv.advertisement_id and ad.is_active=1 and ad.is_deleted=0
    left join tbl_discount disc on disc.discount_id = ad.discount_id and disc.is_active=1 and disc.is_delete=0
    where w.user_id=? and w.is_delete=0 and w.is_active=1 and adv.is_deleted=0 and adv.is_active=1
    order by w.created_at desc
    limit ?, ?`,
    [user_id, offset, limit],
  );

  return query;
};

// fetch my ads
const fetchMyAds = async (data = {}, user_id) => {
  let page = data.page || 1;
  let limit = data.limit || 10;
  let offset = (page - 1) * limit;

  const [query] = await conn.query(
    `select adv.advertisement_id, adv.title, adv.description, adv.created_at, adv.city,
    adv.price as advertisement_price,
    ifnull(disc.discount_id, 0) as discount_id,
    ifnull(disc.discount_name, '') as discount_name,
    ifnull(disc.amount_type, '') as discount_type,
    ifnull(disc.amount, 0) as discount_value,
    cat.category_id as category_id, cat.cate_name as category_name, sub_cat.category_id as sub_category_id, sub_cat.cate_name as sub_category_name,

    (select json_arrayagg(json_object('media_type', media_type, 'media_url', media_url)) as advertisement_media
    from tbl_advertisement_data adv_data
    where adv_data.advertisement_id = adv.advertisement_id and adv_data.is_deleted=0 and adv_data.is_active=1) as media,

    (select count(*) from tbl_wishlist w where w.advertisement_id=adv.advertisement_id and w.is_delete=0 and w.is_active=1) as saved_count

    from tbl_advertisement adv
    left join tbl_category sub_cat on sub_cat.category_id = adv.sub_category_id
    left join tbl_category cat on cat.category_id = sub_cat.parent_id
    left join tbl_advertisement_discount ad on ad.advertisement_id = adv.advertisement_id and ad.is_active=1 and ad.is_deleted=0
    left join tbl_discount disc on disc.discount_id = ad.discount_id and disc.is_active=1 and disc.is_delete=0
    where adv.user_id=? and adv.is_deleted=0 and adv.is_active=1
    order by adv.created_at desc
    limit ?, ?`,
    [user_id, offset, limit],
  );

  return query;
};

// soft delete profile
const deleteProfile = async (user_id) => {
  const [query] = await conn.query(
    `update tbl_user set is_deleted=1, is_active=0 where user_id=? and is_deleted=0 and is_active=1`,
    [user_id],
  );
  console.log("repo delete pro", query);
  return query.affectedRows;
};

// fetch notifications
const fetchNotifications = async (data = {}, user_id) => {
  let page = data.page || 1;
  let limit = data.limit || 10;
  let offset = (page - 1) * limit;

  const [query] = await conn.query(
    `select notification_id, user_id, order_id, message, is_read, created_at
    from tbl_notification
    where user_id=? and is_deleted=0 and is_active=1
    order by notification_id desc
    limit ?, ?`,
    [user_id, offset, limit],
  );

  if (query.length > 0) {
    let ids = query.map((item) => item.notification_id);
    await conn.query(
      `update tbl_notification set is_read=1 where user_id=? and notification_id in (?)`,
      [user_id, ids],
    );
  }

  return query;
};

// fetch languages
const fetchLanguages = async () => {
  const [query] = await conn.query(
    `select lang_id, name from tbl_lang where is_active=1 and is_delete=0`,
  );
  return query;
};

// check credential for edit profile
const checkCredentialForEdit = async (data, user_id) => {
  const { email, country_code, phone, username } = data;
  let errors = {};

  const [[emailExist]] = await conn.query(
    `select user_id from tbl_user where email=? and is_deleted=0 and is_active=1 and user_id != ?`,
    [email, user_id],
  );
  if (emailExist) errors.email = "emailAlreadyExist";

  const [[phoneExist]] = await conn.query(
    `select user_id from tbl_user where concat(country_code, phone)=? and is_deleted=0 and is_active=1 and user_id != ?`,
    [country_code + phone, user_id],
  );
  if (phoneExist) errors.phone = "phoneAlreadyExist";

  const [[usernameExist]] = await conn.query(
    `select user_id from tbl_user where username=? and is_deleted=0 and is_active=1 and user_id != ?`,
    [username, user_id],
  );
  if (usernameExist) errors.username = "usernameAlreadyExist";

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return { success: true, errors: {} };
};

// edit profile
const editProfile = async (data, user_id) => {
  const { first_name, last_name, email, country_code, phone, username } = data;
  const [query] = await conn.query(
    `update tbl_user set first_name=?, last_name=?, email=?, country_code=?, phone=?, username=? where user_id=? and is_deleted=0 and is_active=1`,
    [first_name, last_name, email, country_code, phone, username, user_id],
  );
  return query.affectedRows;
};

// fetch profile
const fetchProfile = async (user_id) => {
  const [[query]] = await conn.query(
    `select user_id, first_name, last_name, email, country_code, phone, username from tbl_user where user_id=? and is_deleted=0 and is_active=1`,
    [user_id],
  );
  return query;
};

// fetch about us
const fetchAboutUs = async () => {
  const [[query]] = await conn.query(
    `select cms_id, title, description from tbl_cms where title='About Us' and is_active=1 and is_delete=0`,
  );
  return query;
};

// fetch faq
const fetchFaq = async () => {
  const [query] = await conn.query(
    `select faq_id, question, answer from tbl_faqs where is_active=1 and is_delete=0`,
  );
  return query;
};

// fetch terms and conditions
const fetchTermsAndConditions = async () => {
  const [[query]] = await conn.query(
    `select cms_id, title, description from tbl_cms where title='Terms & Conditions' and is_active=1 and is_delete=0`,
  );
  return query;
};

// fetch privacy policy
const fetchPrivacyPolicy = async () => {
  const [[query]] = await conn.query(
    `select cms_id, title, description from tbl_cms where title='Privacy Policy' and is_active=1 and is_delete=0`,
  );
  return query;
};

// create contact us
const createContactUs = async (data, user_id) => {
  const { first_name, last_name, email, subject, description } = data;
  const [query] = await conn.query(
    `insert into tbl_contact_us( title, email, description) values(?, ?, ?)`,
    [subject, email, description],
  );
  return query.affectedRows;
};

// check advertisement ownership
const checkAdvertisementOwnership = async (advertisement_id, user_id) => {
  const [[query]] = await conn.query(
    `select advertisement_id from tbl_advertisement where advertisement_id=? and user_id=? and is_deleted=0 and is_active=1`,
    [advertisement_id, user_id],
  );
  return query;
};

// create advertisement
const createAdvertisement = async (data, media = [], user_id) => {
  const {
    title,
    description,
    latitude,
    longitude,
    location_name,
    city,
    state,
    country,
    sub_category_id,
    attribute_id,
    additional_info,
    extra_info,
    price,
    qty,
  } = data;

  let insertId = null;
  const [query] = await conn.query(
    `insert into tbl_advertisement(user_id, title, description, latitude, longitude, location_name, city, state, country, sub_category_id, attribute_id, additional_info, extra_info, price, qty) values(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      user_id,
      title,
      description,
      latitude,
      longitude,
      location_name,
      city,
      state,
      country,
      sub_category_id,
      attribute_id,
      additional_info || null,
      extra_info || null,
      price,
      qty,
    ],
  );
  insertId = query.insertId;

  for (let i = 0; i < media.length; i++) {
    await conn.query(
      `insert into tbl_advertisement_data(advertisement_id, media_url, media_type) values(?, ?, ?)`,
      [insertId, media[i].media_url, media[i].media_type],
    );
  }

  return insertId;
};

// edit advertisement
const editAdvertisement = async (advertisement_id, data) => {
  const {
    title,
    description,
    latitude,
    longitude,
    location_name,
    city,
    state,
    country,
    sub_category_id,
    attribute_id,
    additional_info,
    extra_info,
    price,
    qty,
  } = data;

  try {
    await conn.query(
      `update tbl_advertisement set title=?, description=?, latitude=?, longitude=?, location_name=?, city=?, state=?, country=?, sub_category_id=?, attribute_id=?, additional_info=?, extra_info=?, price=?, qty=? where advertisement_id=? and is_deleted=0 and is_active=1`,
      [
        title,
        description,
        latitude,
        longitude,
        location_name,
        city,
        state,
        country,
        sub_category_id,
        attribute_id,
        additional_info || null,
        extra_info || null,
        price,
        qty,
        advertisement_id,
      ],
    );
  } catch (error) {
    if (error.code === "ER_BAD_FIELD_ERROR") {
      await conn.query(
        `update tbl_advertisement set title=?, description=?, latitude=?, longitude=?, location_name=?, city=?, state=?, country=?, sub_category_id=?, attribute_id=?, additional_info=?, extra_info=?, price=? where advertisement_id=? and is_deleted=0 and is_active=1`,
        [
          title,
          description,
          latitude,
          longitude,
          location_name,
          city,
          state,
          country,
          sub_category_id,
          attribute_id,
          additional_info || null,
          extra_info || null,
          price,
          advertisement_id,
        ],
      );
    } else {
      throw error;
    }
  }

  return 1;
};

// add advertisement media
const addAdvertisementMedia = async (advertisement_id, media) => {
  const [query] = await conn.query(
    `insert into tbl_advertisement_data(advertisement_id, media_url, media_type) values(?, ?, ?)`,
    [advertisement_id, media.media_url, media.media_type],
  );
  return query.affectedRows;
};

// remove advertisement media
const removeAdvertisementMedia = async (
  advertisement_id,
  advertisement_data_id,
) => {
  const [query] = await conn.query(
    `update tbl_advertisement_data set is_deleted=1 where advertisement_id=? and advertisement_data_id=? and is_deleted=0 and is_active=1`,
    [advertisement_id, advertisement_data_id],
  );
  return query.affectedRows;
};

// delete advertisement
const deleteAdvertisement = async (advertisement_id, user_id) => {
  const [query] = await conn.query(
    `update tbl_advertisement set is_deleted=1 where advertisement_id=? and user_id=? and is_deleted=0 and is_active=1`,
    [advertisement_id, user_id],
  );
  return query.affectedRows;
};

// fetch advertisement for cart
const fetchAdvertisementForCart = async (advertisement_id) => {
  const [[query]] = await conn.query(
    `select adv.advertisement_id,
    adv.price as advertisement_price,
    ifnull(disc.discount_id, 0) as discount_id,
    ifnull(disc.discount_name, '') as discount_name,
    ifnull(disc.amount_type, '') as discount_type,
    ifnull(disc.amount, 0) as discount_value,
    adv.qty,
    adv.user_id,
    adv.latitude,
    adv.longitude
    from tbl_advertisement adv
    left join tbl_advertisement_discount ad on ad.advertisement_id = adv.advertisement_id and ad.is_active=1 and ad.is_deleted=0
    left join tbl_discount disc on disc.discount_id = ad.discount_id and disc.is_active=1 and disc.is_delete=0
    where adv.advertisement_id=? and adv.is_deleted=0 and adv.is_active=1`,
    [advertisement_id],
  );
  return query;
};

// add or update cart item
const cartItem = async (advertisement_id, quantity, total_price, user_id) => {
  const [[existing]] = await conn.query(
    `select cart_item_id from tbl_cart_items where user_id=? and advertisement_id=? limit 1`,
    [user_id, advertisement_id],
  );

  if (quantity === 0) {
    if (!existing) return 1;
    const [query] = await conn.query(
      `delete from tbl_cart_items  where cart_item_id=?`,
      [existing.cart_item_id],
    );
    return query.affectedRows;
  }

  if (existing) {
    const [query] = await conn.query(
      `update tbl_cart_items set qty=?, total_price=? where cart_item_id=?`,
      [quantity, total_price, existing.cart_item_id],
    );
    return query.affectedRows;
  }

  const [query] = await conn.query(
    `insert into tbl_cart_items(user_id, advertisement_id, qty, total_price) values(?, ?, ?, ?)`,
    [user_id, advertisement_id, quantity, total_price],
  );
  return query.affectedRows;
};

// fetch user cart
const fetchUserCart = async (user_id) => {
  const [query] = await conn.query(
    `select c.cart_item_id, c.advertisement_id, c.qty,
    adv.price as advertisement_price,
    ifnull(disc.discount_id, 0) as discount_id,
    ifnull(disc.discount_name, '') as discount_name,
    ifnull(disc.amount_type, '') as discount_type,
    ifnull(disc.amount, 0) as discount_value,
    round(c.qty * adv.price, 2) as total_price,
    adv.latitude,
    adv.longitude,
    adv.title, cat.cate_name as category_name, sub_cat.cate_name as sub_category_name, attr.name as attribute_name,
    (select media_url from tbl_advertisement_data where advertisement_id=adv.advertisement_id and is_deleted=0 and is_active=1 limit 1) as image_url
    from tbl_cart_items c
    left join tbl_advertisement adv on adv.advertisement_id=c.advertisement_id
    left join tbl_category sub_cat on sub_cat.category_id=adv.sub_category_id
    left join tbl_category cat on cat.category_id=sub_cat.parent_id
    left join tbl_attribute attr on attr.attribute_id=adv.attribute_id
    left join tbl_advertisement_discount ad on ad.advertisement_id = adv.advertisement_id and ad.is_active=1 and ad.is_deleted=0
    left join tbl_discount disc on disc.discount_id = ad.discount_id and disc.is_active=1 and disc.is_delete=0
    where c.user_id=? and c.is_delete=0 and c.is_active=1 and adv.is_deleted=0 and adv.is_active=1`,
    [user_id],
  );
  return query || 0;
};

// create payment
const createPayment = async (data) => {
  const {
    user_id,
    payment_type,
    upi_id,
    card_holder_name,
    card_name,
    card_type,
    card_expiry,
    card_number,
    bank,
    status,
  } = data;

  const object = {
    user_id,
    payment_type,
    upi_id: upi_id || null,
    card_holder_name: card_holder_name || null,
    card_name: card_name || null,
    card_type: card_type || null,
    card_expiry: card_expiry || null,
    card_number: card_number || null,
    bank: bank || null,
    status,
  };

  const [query] = await conn.query(`insert into tbl_payment set ?`, [object]);
  return query.insertId || 0;
};

// fetch payment by id
const fetchPaymentById = async (payment_id, user_id) => {
  const [[query]] = await conn.query(
    `select payment_id, user_id, payment_type, upi_id, card_holder_name, card_name, card_type, card_expiry, card_number, bank, status, is_active, is_deleted, created_at, deleted_at
     from tbl_payment
     where payment_id=? and user_id = ? and is_active=1 and is_deleted=0`,
    [payment_id, user_id],
  );
  return query || null;
};

// check if payment is used in any order
const checkPaymentUsed = async (payment_id) => {
  const [[query]] = await conn.query(
    `select payment_id from tbl_order where payment_id=? and is_active=1 and is_delete=0 limit 1`,
    [payment_id],
  );
  return query;
};

// fetch tax by id
const fetchTaxById = async (tax_id) => {
  const [[query]] = await conn.query(
    `select tax_id, tax_name, value_type, value
     from tbl_tax
     where tax_id=? and is_active=1 and is_delete=0`,
    [tax_id],
  );
  return query || null;
};

// create order
const createOrder = async (data, cart, user_id) => {
  const {
    payment_id,
    tax_id,
    tax_type,
    tax_amount,
    delivery_charge,
    total_price,
    address1,
    address2,
    postal_code,
    latitude,
    longitude,
    city,
    state,
    country,
    subtotal,
  } = data;
  let items = [];

  const [orderQuery] = await conn.query(
    `insert into tbl_order(user_id, subtotal, tax_id, tax_type, tax_amount, delivery_charge, total_price, payment_id, address1, address2, postal_code, latitude, longitude, city, state, country) values( ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      user_id,
      subtotal,
      tax_id,
      tax_type,
      tax_amount,
      delivery_charge,
      total_price,
      payment_id,
      address1,
      address2 || null,
      postal_code,
      latitude,
      longitude,
      city,
      state,
      country,
    ],
  );

  const order_id = orderQuery.insertId;

  for (let item of cart) {
    await conn.query(
      `insert into tbl_order_items(order_id, advertisement_id, title, image_url, qty, price, total_price, category_name, sub_category_name, attribute_name) values(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        order_id,
        item.advertisement_id,
        item.title,
        item.image_url,
        item.qty,
        item.price,
        item.total_price,
        item.category_name,
        item.sub_category_name,
        item.attribute_name,
      ],
    );

    await conn.query(
      `update tbl_advertisement set qty=qty-? where advertisement_id=? and is_deleted=0 and is_active=1`,
      [item.qty, item.advertisement_id],
    );
  }

  await conn.query(`insert into tbl_order_tracking(order_id) values(?)`, [
    order_id,
  ]);

  await conn.query(`delete from tbl_cart_items where user_id=?`, [user_id]);

  return order_id;
};

// Fetch Order details
const fetchOrderDetails = async (order_id, user_id) => {
  const [[order]] = await conn.query(
    `select od.order_id, od.user_id, od.subtotal, od.tax_id, tax.tax_name, tax.value as tax_value, od.tax_type, od.tax_amount, od.delivery_charge, od.total_price, od.payment_id, od.address1, od.address2, od.postal_code, od.latitude, od.longitude, od.city, od.state, od.country, od.created_at,
    payment.payment_type, payment.upi_id, payment.card_name, payment.card_type, payment.card_expiry, payment.card_number, payment.bank, payment.status as payment_status,
    max(tracking.order_status) as order_status
    from tbl_order od
    left join tbl_payment payment on payment.payment_id = od.payment_id 
    left join tbl_tax tax on tax.tax_id = od.tax_id
    left join tbl_order_tracking tracking on tracking.order_id = od.order_id
    where od.order_id=? and od.user_id=? and od.is_delete=0 and od.is_active=1`,
    [order_id, user_id],
  );
  if (!order) return null;

  const [items] = await conn.query(
    `select advertisement_id, title, image_url, qty, price, total_price, category_name, sub_category_name, attribute_name from tbl_order_items where order_id=?`,
    [order_id],
  );
  order.order_items = items;
  return order;
};

// check order ownership for cancellation
const checkOrderOwnership = async (order_id, user_id) => {
  const [[query]] = await conn.query(
    `select order_id from tbl_order where order_id=? and user_id=? and is_delete=0 and is_active=1`,
    [order_id, user_id],
  );
  return query;
};

// fetch latest order status
const fetchLatestOrderStatus = async (order_id) => {
  const [[query]] = await conn.query(
    `select order_status from tbl_order_tracking where order_id=? and is_deleted=0 and is_active=1 order by track_id desc limit 1`,
    [order_id],
  );
  return query;
};

// cancel order and update tracking
const cancelOrder = async (order_id, user_id) => {
  const [trackingQuery] = await conn.query(
    `insert into tbl_order_tracking(order_id, order_status) values(?, 'cancelled')`,
    [order_id],
  );

  if (!trackingQuery.affectedRows) return 0;

  const [qtyQuery] = await conn.query(
    `update tbl_advertisement adv
    inner join tbl_order_items oi on oi.advertisement_id=adv.advertisement_id
    set adv.qty=adv.qty+oi.qty
    where oi.order_id=? and adv.is_deleted=0 and adv.is_active=1`,
    [order_id],
  );

  return trackingQuery.affectedRows + qtyQuery.affectedRows;
};

// order history
const orderHistory = async (data = {}, user_id) => {
  let page = data.page || 1;
  let limit = data.limit || 10;
  let offset = (page - 1) * limit;

  const [query] = await conn.query(
    `select od.order_id, od.subtotal, od.tax_id, tax.tax_name, tax.value as tax_value, od.tax_type, od.tax_amount, od.delivery_charge, od.total_price, od.city, od.state, od.country, od.created_at,
    payment.status as payment_status,
    max(tracking.order_status) as order_status,
    (select count(*) from tbl_order_items oi where oi.order_id = od.order_id) as total_items,
    (select image_url from tbl_order_items oi where oi.order_id = od.order_id limit 1) as image_url
    from tbl_order od
    left join tbl_payment payment on payment.payment_id = od.payment_id
    left join tbl_tax tax on tax.tax_id = od.tax_id
    left join tbl_order_tracking tracking on tracking.order_id = od.order_id
    where od.user_id=? and od.is_delete=0 and od.is_active=1
    group by od.order_id
    order by od.order_id desc
    limit ?, ?`,
    [user_id, offset, limit],
  );

  return query;
};

// Fetch address
const fetchAddress = async (data) => {
  const { address_id, user_id } = data;

  const [[address]] = await conn.query(
    `SELECT
      a.address_id,
      a.user_id,
      a.name,
      a.address1,
      a.address2,
      a.city,
      a.state,
      a.country,
      a.postal_code,
      a.latitude,
      a.longitude,
      a.is_default
    FROM tbl_address a

    WHERE a.user_id = ?
      AND a.is_active = 1
      AND a.is_deleted = 0
      AND address_id = ?`,
    [user_id, address_id],
  );

  return address || null;
};

// Create address
const createAddress = async (data) => {
  const {
    user_id,
    name,
    address1,
    address2,
    city,
    state,
    country,
    postal_code,
    latitude,
    longitude,
    is_default,
  } = data;
  const object = {
    user_id,
    name,
    address1,
    address2,
    city,
    state,
    country,
    postal_code,
    latitude,
    longitude,
    is_default: is_default || 0,
  };
  const [address] = await conn.query(`INSERT INTO tbl_address set ?`, [object]);

  return address.insertId || null;
};

// Fetch addresses
const fetchAddresses = async (data) => {
  const { user_id, page = 1, limit = 10 } = data;

  const [addresses] = await conn.query(
    `SELECT
      a.address_id,
      a.user_id,
      a.name,
      a.address1,
      a.address2,
      a.city,
      a.state,
      a.country,
      a.postal_code,
      a.latitude,
      a.longitude,
      a.is_default
    FROM tbl_address a

    WHERE a.user_id = ?
      AND a.is_active = 1
      AND a.is_deleted = 0

      LIMIT ?, ?`,
    [user_id, (page - 1) * limit, limit],
  );
  // console.log(addresses);
  return addresses || null;
};

// Update address
const updateAddress = async (data, address_id, user_id) => {
  const [result] = await conn.query(
    `UPDATE tbl_address SET ? WHERE address_id = ? AND user_id = ? AND is_active = 1 AND is_deleted = 0`,
    [data, address_id, user_id],
  );

  return result.changedRows;
};

// Set address as default
const setDefaultAddress = async (address_id, user_id) => {
  // First reset all defaults to 0
  await resetDefaultAddress(user_id);

  const [result] = await conn.query(
    `UPDATE tbl_address SET is_default = 1 WHERE address_id = ? AND user_id = ? AND is_active = 1 AND is_deleted = 0`,
    [address_id, user_id],
  );
  return result.changedRows;
};

// Delete address
const deleteAddress = async (data) => {
  const { address_id, user_id } = data;

  const [result] = await conn.query(
    `UPDATE tbl_address
     SET is_active = 0,
         is_deleted = 1
     WHERE address_id = ? AND user_id = ? AND is_active = 1 AND is_deleted = 0`,
    [address_id, user_id],
  );
  return result.changedRows || 0;
};

// Create card
const createCard = async (data) => {
  const {
    user_id,
    card_name,
    card_holder_name,
    bank,
    card_type,
    card_number,
    exp_at,
  } = data;

  const object = {
    user_id,
    card_name: card_name || null,
    card_holder_name,
    bank: bank || null,
    card_type,
    card_number,
    exp_at,
  };

  const [card] = await conn.query(`INSERT INTO tbl_card_details SET ?`, [
    object,
  ]);

  return card.insertId;
};

// Fetch card
const fetchCard = async (data) => {
  const { card_detail_id, user_id } = data;

  const [[card]] = await conn.query(
    `SELECT
      card_detail_id,
      card_name,
      card_holder_name,
      bank,
      card_type,
      card_number,
      exp_at,
      is_default
    FROM tbl_card_details
    WHERE user_id = ?
      AND card_detail_id = ?
    LIMIT 1`,
    [user_id, card_detail_id],
  );

  // console.log(card, user_id, card_detail_id);
  return card || null;
};

// Fetch cards
const fetchCards = async (data) => {
  const { user_id, page = 1, limit = 10 } = data;

  const [cards] = await conn.query(
    `SELECT

      card_detail_id,
      card_name,
      card_holder_name,
      bank,
      card_type,
      card_number,
      exp_at,
      is_default

    FROM tbl_card_details
    WHERE user_id = ?
    ORDER BY is_default DESC, created_at DESC
    LIMIT ?, ?`,
    [user_id, (page - 1) * limit, limit],
  );

  return cards || null;
};

// Delete card
const deleteCard = async (data) => {
  const { card_detail_id, user_id } = data;

  const [result] = await conn.query(
    `delete from tbl_card_details where card_detail_id = ? and user_id = ?`,
    [card_detail_id, user_id],
  );
  return result.affectedRows || 0;
};

// Count total addresses user have
const countUserAddresses = async (user_id) => {
  const [[{ count }]] = await conn.query(
    `SELECT COUNT(*) AS count FROM tbl_address WHERE user_id = ? AND is_active = 1 AND is_deleted = 0`,
    [user_id],
  );
  return count || 0;
};

// Insert Notification
const insertNotification = async (
  user_id,
  notification_type,
  item_id,
  message,
) => {
  const object = {
    user_id,
    notification_type,
    item_id,
    message,
  };
  const [query] = await conn.query(`INSERT INTO tbl_notification SET ?`, [
    object,
  ]);
  return query.insertId;
};

// search history
const fetchSearchHistory = async (user_id) => {
  const [query] = await conn.query(
    `select search_id, user_id, query, created_at from tbl_search_history where user_id=? and is_active=1 and is_deleted=0 order by search_id desc limit 10`,
    [user_id],
  );
  return query;
};

// add favourite
const addFavourite = async (advertisement_id, user_id) => {
  const [[existing]] = await conn.query(
    `select wishlist_id, is_active, is_delete from tbl_wishlist where user_id=? and advertisement_id=?`,
    [user_id, advertisement_id],
  );

  if (existing) {
    const [result] = await conn.query(
      `delete from tbl_wishlist where wishlist_id=?`,
      [existing.wishlist_id],
    );
    return "deleted";
  }

  const [result] = await conn.query(
    `insert into tbl_wishlist(user_id, advertisement_id) values(?, ?)`,
    [user_id, advertisement_id],
  );
  return "added";
};
module.exports = {
  fetchSearchHistory,
  addFavourite,
  insertNotification,
  createPayment,
  fetchPaymentById,
  fetchTaxById,
  fetchAddresses,
  fetchAddress,
  createAddress,
  countUserAddresses,
  updateAddress,
  deleteAddress,
  createCard,
  fetchCard,
  fetchCards,
  deleteCard,
  updateLocation,
  getLocation,
  notificationCounter,
  fetchCategory,
  fetchBanner,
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
  checkCredentialForEdit,
  editProfile,
  fetchProfile,
  fetchAboutUs,
  fetchFaq,
  fetchTermsAndConditions,
  fetchPrivacyPolicy,
  createContactUs,
  checkAdvertisementOwnership,
  createAdvertisement,
  editAdvertisement,
  addAdvertisementMedia,
  removeAdvertisementMedia,
  deleteAdvertisement,
  fetchAdvertisementForCart,
  cartItem,
  fetchUserCart,
  createOrder,
  getUserById,
  fetchOrderDetails,
  checkOrderOwnership,
  fetchLatestOrderStatus,
  cancelOrder,
  orderHistory,
  checkPaymentUsed,
};
