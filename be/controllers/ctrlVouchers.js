const vouchersService = require("../services/vouchersService");

exports.getAllVouchers = async (req, res, next) => {
  try {
    const list = await vouchersService.getAllVouchers();
    res.status(200).json({
      success: true,
      message: "Lấy danh sách mã giảm giá thành công",
      data: list,
    });
  } catch (error) {
    next(error);
  }
};

exports.getVoucher = async (req, res, next) => {
  try {
    const voucher = await vouchersService.getVoucherById(req.params.id);
    if (!voucher) {
      return res
        .status(404)
        .json({ success: false, message: "Không tìm thấy mã giảm giá" });
    }
    res.status(200).json({
      success: true,
      data: voucher,
    });
  } catch (error) {
    next(error);
  }
};

exports.createVoucher = async (req, res, next) => {
  try {
    const newVoucher = await vouchersService.createVoucher(req.body);
    res.status(201).json({
      success: true,
      message: "Tạo mã giảm giá thành công",
      data: newVoucher,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateVoucher = async (req, res, next) => {
  try {
    const updated = await vouchersService.updateVoucher(
      req.params.id,
      req.body
    );
    if (!updated) {
      return res
        .status(404)
        .json({ success: false, message: "Không tìm thấy mã giảm giá" });
    }
    res.status(200).json({
      success: true,
      message: "Cập nhật thành công",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteVoucher = async (req, res, next) => {
  try {
    const success = await vouchersService.deleteVoucher(req.params.id);
    if (!success) {
      return res
        .status(404)
        .json({ success: false, message: "Không tìm thấy mã giảm giá" });
    }
    res.status(200).json({
      success: true,
      message: "Xóa thành công",
    });
  } catch (error) {
    next(error);
  }
};
