const paymentsService = require("../services/paymentsService");

exports.getAllPayments = async (req, res, next) => {
  try {
    const list = await paymentsService.getAllPayments();
    res.status(200).json({
      success: true,
      message: "Lấy danh sách thanh toán thành công",
      data: list,
    });
  } catch (error) {
    next(error);
  }
};

exports.getMyPayments = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const list = await paymentsService.getPaymentsByUserId(userId);
    res.status(200).json({
      success: true,
      message: "Lấy lịch sử thanh toán thành công",
      data: list,
    });
  } catch (error) {
    next(error);
  }
};

exports.createPayment = async (req, res, next) => {
  try {
    const data = req.body;
    data.user_id = req.user.id; // Assign to logged-in user

    const newPayment = await paymentsService.createPayment(data);
    res.status(201).json({
      success: true,
      message: "Tạo thanh toán thành công",
      data: newPayment,
    });
  } catch (error) {
    next(error);
  }
};

exports.updatePayment = async (req, res, next) => {
  try {
    const updated = await paymentsService.updatePayment(
      req.params.id,
      req.body
    );
    if (!updated) {
      return res
        .status(404)
        .json({ success: false, message: "Không tìm thấy thanh toán" });
    }
    res.status(200).json({
      success: true,
      message: "Cập nhật thanh toán thành công",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

exports.deletePayment = async (req, res, next) => {
  try {
    const success = await paymentsService.deletePayment(req.params.id);
    if (!success) {
      return res
        .status(404)
        .json({ success: false, message: "Không tìm thấy thanh toán" });
    }
    res.status(200).json({
      success: true,
      message: "Xóa thanh toán thành công",
    });
  } catch (error) {
    next(error);
  }
};

exports.exportPaymentsToExcel = async (req, res, next) => {
  try {
    const excelBuffer = await paymentsService.exportPaymentsToExcel();

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=Payments_${
        new Date().toISOString().split("T")[0]
      }.xlsx`
    );

    res.send(excelBuffer);
  } catch (error) {
    next(error);
  }
};
