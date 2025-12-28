var express = require("express");
var router = express.Router();
var ctrlBookingTour = require("../controllers/ctrlBookingTour");
const { verifyToken, verifyTokenStaff } = require("../middleware/authToken");

// User operations
router.post("/create", verifyToken, ctrlBookingTour.createBooking);
router.get("/my-bookings", verifyToken, ctrlBookingTour.getMyBookings);
router.get("/:id", verifyToken, ctrlBookingTour.getBookingDetail);
router.put("/cancel/:id", verifyToken, ctrlBookingTour.cancelBooking);
router.put(
  "/customer/:customerId",
  verifyToken,
  ctrlBookingTour.updateCustomer
);

// Admin/Staff operations
router.get(
  "/all/bookings",
  verifyToken,
  verifyTokenStaff,
  ctrlBookingTour.getAllBookings
);
router.put(
  "/approve/:id",
  verifyToken,
  verifyTokenStaff,
  ctrlBookingTour.approveBooking
);
router.put(
  "/reject/:id",
  verifyToken,
  verifyTokenStaff,
  ctrlBookingTour.rejectBooking
);
router.delete(
  "/delete/:id",
  verifyToken,
  verifyTokenStaff,
  ctrlBookingTour.deleteBooking
);
router.get("/export/:id", verifyToken, ctrlBookingTour.exportExcel);
router.get("/export-pdf/:id", verifyToken, ctrlBookingTour.exportPDF);

module.exports = router;
