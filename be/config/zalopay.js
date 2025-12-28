// ZaloPay Test Environment Configuration
module.exports = {
  // ZaloPay Sandbox Credentials
  appId: "2553",
  key1: "PcY4iZIKFCIdgZvA6ueMcMHHUbRLYjPL",
  key2: "kLtgPl8HHhfvMuDHPwKfgfsY4Ydm9eIz",

  // Endpoints
  endpoint: "https://sb-openapi.zalopay.vn/v2/create",
  callbackEndpoint: "https://sb-openapi.zalopay.vn/v2/query",

  // Callback URL (update this with your actual backend URL)
  callbackUrl: "http://localhost:3002/api/zalopay/callback",

  // Return URL (update this with your actual frontend URL)
  returnUrl: "http://localhost:3002/pages/booking/zalopay-return",
};
