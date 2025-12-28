var express = require("express");
var router = express.Router();
var ctrlStatistics = require("../controllers/ctrlStatistics");
const { verifyToken, verifyTokenStaff } = require("../middleware/authToken");

// All statistics routes require Staff/Admin access
router.get(
  "/overview",
  verifyToken,
  verifyTokenStaff,
  ctrlStatistics.getOverview
);
router.get(
  "/revenue",
  verifyToken,
  verifyTokenStaff,
  ctrlStatistics.getRevenueStats
);
router.get(
  "/bookings",
  verifyToken,
  verifyTokenStaff,
  ctrlStatistics.getBookingStats
);
router.get(
  "/top-tours",
  verifyToken,
  verifyTokenStaff,
  ctrlStatistics.getTopTours
);
router.get(
  "/users",
  verifyToken,
  verifyTokenStaff,
  ctrlStatistics.getUserStats
);
router.get(
  "/vouchers",
  verifyToken,
  verifyTokenStaff,
  ctrlStatistics.getVoucherStats
);
router.get(
  "/monthly-revenue",
  verifyToken,
  verifyTokenStaff,
  ctrlStatistics.getMonthlyRevenue
);
router.get(
  "/payments",
  verifyToken,
  verifyTokenStaff,
  ctrlStatistics.getPaymentStats
);
router.get(
  "/reviews",
  verifyToken,
  verifyTokenStaff,
  ctrlStatistics.getReviewStats
);
router.get(
  "/top-customers",
  verifyToken,
  verifyTokenStaff,
  ctrlStatistics.getTopCustomers
);

module.exports = router;
