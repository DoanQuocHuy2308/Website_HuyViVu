var express = require("express");
var router = express.Router();
var ctrlAuth = require("../controllers/ctrlAuth");
const { verifyToken, verifyTokenAdmin } = require("../middleware/authToken");

router.post("/login", ctrlAuth.login);
router.post("/register", ctrlAuth.register);
router.post("/register-employee", ctrlAuth.registerEmployee);
router.post("/forgot-password", ctrlAuth.forgotPassword);
router.post("/verify-otp", ctrlAuth.verifyOtp);
router.post("/reset-password", ctrlAuth.resetPassword);

module.exports = router;
