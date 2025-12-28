var express = require("express");
var router = express.Router();
var ctrlPayments = require("../controllers/ctrlPayments");
const { verifyToken, verifyTokenStaff } = require("../middleware/authToken");

// Admin/Staff routes
router.get("/", verifyToken, verifyTokenStaff, ctrlPayments.getAllPayments);
router.get(
  "/export",
  verifyToken,
  verifyTokenStaff,
  ctrlPayments.exportPaymentsToExcel
);
router.put(
  "/update/:id",
  verifyToken,
  verifyTokenStaff,
  ctrlPayments.updatePayment
);
router.delete(
  "/delete/:id",
  verifyToken,
  verifyTokenStaff,
  ctrlPayments.deletePayment
);

// User routes
router.get("/my-payments", verifyToken, ctrlPayments.getMyPayments);
router.post("/add", verifyToken, ctrlPayments.createPayment);

module.exports = router;
