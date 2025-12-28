const axios = require("axios");
const crypto = require("crypto");
const moment = require("moment");
const qs = require("qs");
const zalopayConfig = require("../config/zalopay");

/**
 * Generate MAC for ZaloPay request
 */
const generateMAC = (data, key) => {
  const hmac = crypto.createHmac("sha256", key);
  hmac.update(data);
  return hmac.digest("hex");
};

/**
 * Create ZaloPay payment order
 * @param {Object} orderData - Order information
 * @returns {Promise<Object>} ZaloPay payment URL and order info
 */
exports.createPayment = async (orderData) => {
  const { bookingId, amount, description, userEmail, userName } = orderData;

  // Generate unique transaction ID (shortened to avoid length issues)
  const shortBookingId = bookingId.substring(0, 8);
  const appTransId = `${moment().format("YYMMDD")}_${shortBookingId}`;

  const order = {
    app_id: zalopayConfig.appId,
    app_trans_id: appTransId,
    app_user: userEmail || "user@example.com",
    app_time: Date.now(),
    amount: Math.round(amount),
    item: JSON.stringify([
      {
        itemid: bookingId,
        itemname: description || "Tour Booking",
        itemprice: Math.round(amount),
        itemquantity: 1,
      },
    ]),
    embed_data: JSON.stringify({
      redirecturl: `${zalopayConfig.returnUrl}?bookingId=${bookingId}`,
      bookingId: bookingId,
    }),
    callback_url: zalopayConfig.callbackUrl,
    description: description || `Thanh toán đặt tour #${bookingId}`,
    bank_code: "",
  };

  // Generate MAC
  const data = `${order.app_id}|${order.app_trans_id}|${order.app_user}|${order.amount}|${order.app_time}|${order.embed_data}|${order.item}`;
  order.mac = generateMAC(data, zalopayConfig.key1);

  console.log("ZaloPay create payment request:", order);

  try {
    const response = await axios.post(
      zalopayConfig.endpoint,
      qs.stringify(order),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    console.log("ZaloPay create payment response:", response.data);

    return {
      success: response.data.return_code === 1,
      orderUrl: response.data.order_url,
      appTransId: appTransId,
      zpTransToken: response.data.zp_trans_token,
      returnCode: response.data.return_code,
      returnMessage: response.data.return_message,
    };
  } catch (error) {
    console.error(
      "ZaloPay create payment error:",
      error.response?.data || error.message
    );
    throw new Error(
      error.response?.data?.return_message || "Failed to create ZaloPay payment"
    );
  }
};

/**
 * Verify ZaloPay callback
 * @param {Object} callbackData - Callback data from ZaloPay
 * @returns {Boolean} Verification result
 */
exports.verifyCallback = (callbackData) => {
  try {
    const { data: dataStr, mac: reqMac } = callbackData;

    // Generate MAC from callback data
    const mac = generateMAC(dataStr, zalopayConfig.key2);

    // Verify MAC
    if (reqMac !== mac) {
      console.error("Invalid callback MAC");
      return false;
    }

    return true;
  } catch (error) {
    console.error("ZaloPay verify callback error:", error);
    return false;
  }
};

/**
 * Parse callback data
 * @param {String} dataStr - JSON string from callback
 * @returns {Object} Parsed data
 */
exports.parseCallbackData = (dataStr) => {
  try {
    const data = JSON.parse(dataStr);
    const embedData = JSON.parse(data.embed_data);

    return {
      appTransId: data.app_trans_id,
      amount: data.amount,
      bookingId: embedData.bookingId,
      zpTransId: data.zp_trans_id,
      serverTime: data.server_time,
      status: data.status, // 1: success, 2: failed, 3: processing
    };
  } catch (error) {
    console.error("Parse callback data error:", error);
    return null;
  }
};

/**
 * Query payment status
 * @param {String} appTransId - App transaction ID
 * @returns {Promise<Object>} Payment status
 */
exports.queryPaymentStatus = async (appTransId) => {
  const data = `${zalopayConfig.appId}|${appTransId}|${zalopayConfig.key1}`;
  const mac = generateMAC(data, zalopayConfig.key1);

  const params = {
    app_id: zalopayConfig.appId,
    app_trans_id: appTransId,
    mac: mac,
  };

  try {
    const response = await axios.post(zalopayConfig.callbackEndpoint, null, {
      params: params,
    });

    return {
      returnCode: response.data.return_code,
      returnMessage: response.data.return_message,
      isProcessing: response.data.is_processing,
      amount: response.data.amount,
      zpTransId: response.data.zp_trans_id,
    };
  } catch (error) {
    console.error("ZaloPay query status error:", error);
    throw new Error("Failed to query payment status");
  }
};
