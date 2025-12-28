var express = require("express");
var router = express.Router();
var ctrlUserVouchers = require("../controllers/ctrlUserVouchers");
const { verifyToken, verifyTokenStaff } = require("../middleware/authToken");

// User operations
router.get("/my-vouchers", verifyToken, ctrlUserVouchers.getMyVouchers);
router.post("/save", verifyToken, ctrlUserVouchers.saveUserVoucher);
router.post("/claim", verifyToken, ctrlUserVouchers.claimVoucher);

// Admin operations
router.delete(
  "/delete/:id",
  verifyToken,
  verifyTokenStaff,
  ctrlUserVouchers.deleteUserVoucher
);

module.exports = router;
