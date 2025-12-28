const bookingTourService = require("../services/bookingTourService");
const vietqr = require("../utils/vietqr");

/**
 * Create new booking
 */
exports.createBooking = async (req, res, next) => {
  try {
    const data = {
      ...req.body,
      payment_method: req.body.payment_method,
      user_id: req.user.id,
      note: req.body.note,
      transaction_code: req.body.transaction_code,
    };

    const result = await bookingTourService.createBooking(data);
    const { booking } = result;

    // Generate QR code if payment method is QR Code
    let qrCodeUrl = null;
    if (req.body.payment_method === "QR Code") {
      const bankInfo = vietqr.getBankInfo();
      qrCodeUrl = await vietqr.generateQRCode({
        accountNo: bankInfo.accountNo,
        accountName: bankInfo.accountName,
        bankCode: bankInfo.bankCode,
        amount: booking.final_price,
        description:
          req.body.transaction_code ||
          `Thanh toan tour ${booking.id.substring(0, 8)}`,
      });
    }

    res.status(201).json({
      success: true,
      message: "Đặt tour thành công",
      data: {
        ...result,
        qrCodeUrl: qrCodeUrl,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all bookings (Admin/Staff)
 */
exports.getAllBookings = async (req, res, next) => {
  try {
    const bookings = await bookingTourService.getAllBookings();

    res.status(200).json({
      success: true,
      message: "Lấy danh sách đơn hàng thành công",
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get my bookings
 */
exports.getMyBookings = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const bookings = await bookingTourService.getMyBookings(userId);

    res.status(200).json({
      success: true,
      message: "Lấy danh sách đơn hàng của tôi thành công",
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get booking detail
 */
exports.getBookingDetail = async (req, res, next) => {
  try {
    const booking = await bookingTourService.getBookingById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy đơn hàng",
      });
    }

    // Check permission: owner or staff/admin
    const isOwner = booking.user_id === req.user.id;
    const isStaff = ["staff", "Staff", "admin", "Admin"].includes(
      req.user.role
    );

    if (!isOwner && !isStaff) {
      return res.status(403).json({
        success: false,
        message: "Không có quyền xem đơn hàng này",
      });
    }

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Cancel booking
 */
exports.cancelBooking = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const result = await bookingTourService.cancelBooking(
      req.params.id,
      userId
    );

    res.status(200).json({
      success: true,
      message: `Hủy đơn hàng thành công. Hoàn ${
        result.refundPercent
      }% (${Number(result.refundAmount).toLocaleString("vi-VN")} VNĐ)`,
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Không thể hủy đơn hàng",
    });
  }
};

/**
 * Update customer info
 */
exports.updateCustomer = async (req, res, next) => {
  try {
    const updated = await bookingTourService.updateCustomerInfo(
      req.params.customerId,
      req.body
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy thông tin khách hàng",
      });
    }

    res.status(200).json({
      success: true,
      message: "Cập nhật thông tin khách hàng thành công",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Approve booking (Admin/Staff)
 */
exports.approveBooking = async (req, res, next) => {
  try {
    const booking = await bookingTourService.updateBookingStatus(
      req.params.id,
      "Confirmed"
    );

    res.status(200).json({
      success: true,
      message: "Xác nhận đơn hàng thành công",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Reject booking (Admin/Staff)
 */
exports.rejectBooking = async (req, res, next) => {
  try {
    const { reason } = req.body;
    const booking = await bookingTourService.updateBookingStatus(
      req.params.id,
      "Rejected",
      reason
    );

    res.status(200).json({
      success: true,
      message: "Từ chối đơn hàng thành công",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Export booking to Excel
 */
exports.exportExcel = async (req, res, next) => {
  try {
    const buffer = await bookingTourService.exportBooking(req.params.id);

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=booking_${req.params.id}.xlsx`
    );
    res.send(buffer);
  } catch (error) {
    next(error);
  }
};

/**
 * Export booking to PDF
 */
exports.exportPDF = async (req, res, next) => {
  try {
    const pdfService = require("../utils/pdfExport");
    const booking = await bookingTourService.getBookingById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy đơn hàng",
      });
    }

    const buffer = await pdfService.exportBookingToPDF(booking);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=booking_${req.params.id}.pdf`
    );
    res.send(buffer);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete booking (Admin/Staff)
 */
exports.deleteBooking = async (req, res, next) => {
  try {
    await bookingTourService.deleteBooking(req.params.id);

    res.status(200).json({
      success: true,
      message: "Xóa đơn hàng thành công",
    });
  } catch (error) {
    next(error);
  }
};
