const express = require("express");
const router = express.Router();
const zalopayService = require("../services/zalopayService");
const { verifyToken } = require("../middleware/authToken");

/**
 * Create ZaloPay payment order
 * POST /api/zalopay/create
 */
router.post("/create", verifyToken, async (req, res) => {
  try {
    const { bookingId, amount, description } = req.body;
    const user = req.user;

    if (!bookingId || !amount) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: bookingId, amount",
      });
    }

    const paymentResult = await zalopayService.createPayment({
      bookingId,
      amount,
      description,
      userEmail: user.email,
      userName: user.name,
    });

    if (paymentResult.success) {
      res.status(200).json({
        success: true,
        message: "ZaloPay payment created successfully",
        data: paymentResult,
      });
    } else {
      res.status(400).json({
        success: false,
        message: paymentResult.returnMessage || "Failed to create payment",
      });
    }
  } catch (error) {
    console.error("Create ZaloPay payment error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
});

/**
 * ZaloPay callback endpoint
 * POST /api/zalopay/callback
 */
router.post("/callback", async (req, res) => {
  try {
    const callbackData = req.body;
    console.log("ZaloPay callback received:", callbackData);

    // Verify callback
    const isValid = zalopayService.verifyCallback(callbackData);

    if (!isValid) {
      return res.json({
        return_code: -1,
        return_message: "Invalid callback",
      });
    }

    // Parse callback data
    const parsedData = zalopayService.parseCallbackData(callbackData.data);

    if (!parsedData) {
      return res.json({
        return_code: -1,
        return_message: "Failed to parse callback data",
      });
    }

    // TODO: Update booking status and payment record in database
    // This should be implemented in the booking controller
    console.log("Payment callback data:", parsedData);

    // Respond to ZaloPay
    res.json({
      return_code: 1,
      return_message: "success",
    });
  } catch (error) {
    console.error("ZaloPay callback error:", error);
    res.json({
      return_code: 0,
      return_message: error.message,
    });
  }
});

/**
 * Query payment status
 * GET /api/zalopay/status/:appTransId
 */
router.get("/status/:appTransId", verifyToken, async (req, res) => {
  try {
    const { appTransId } = req.params;

    const status = await zalopayService.queryPaymentStatus(appTransId);

    res.status(200).json({
      success: true,
      data: status,
    });
  } catch (error) {
    console.error("Query ZaloPay status error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to query payment status",
    });
  }
});

module.exports = router;
