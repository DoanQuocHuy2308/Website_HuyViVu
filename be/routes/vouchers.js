var express = require("express");
var router = express.Router();
var ctrlVouchers = require("../controllers/ctrlVouchers");
const { verifyToken, verifyTokenStaff } = require("../middleware/authToken");

// Public route for customers
router.get("/public", ctrlVouchers.getAllVouchers);

// Admin routes
router.get("/", ctrlVouchers.getAllVouchers);
router.get("/:id", verifyToken, verifyTokenStaff, ctrlVouchers.getVoucher);
router.post("/add", verifyToken, verifyTokenStaff, ctrlVouchers.createVoucher);
router.put(
  "/update/:id",
  verifyToken,
  verifyTokenStaff,
  ctrlVouchers.updateVoucher
);
router.delete(
  "/delete/:id",
  verifyToken,
  verifyTokenStaff,
  ctrlVouchers.deleteVoucher
);

module.exports = router;
