const userVouchersService = require("../services/userVouchersService");
const vouchersService = require("../services/vouchersService");

exports.getMyVouchers = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const list = await userVouchersService.getUserVouchers(userId);
    res.status(200).json({
      success: true,
      message: "Lấy danh sách mã giảm giá của tôi thành công",
      data: list,
    });
  } catch (error) {
    next(error);
  }
};

exports.saveUserVoucher = async (req, res, next) => {
  try {
    const { voucher_id } = req.body;
    const userId = req.user.id;

    const voucher = await vouchersService.getVoucherById(voucher_id);
    if (!voucher) {
      return res
        .status(404)
        .json({ success: false, message: "Mã giảm giá không tồn tại" });
    }

    if (voucher.status !== "Active") {
      return res
        .status(400)
        .json({ success: false, message: "Mã giảm giá không khả dụng" });
    }
    const now = new Date();
    if (
      now < new Date(voucher.start_date) ||
      now > new Date(voucher.end_date)
    ) {
      return res.status(400).json({
        success: false,
        message: "Mã giảm giá chưa bắt đầu hoặc đã hết hạn",
      });
    }
    if (voucher.used_count >= voucher.total_count) {
      return res
        .status(400)
        .json({ success: false, message: "Mã giảm giá đã hết lượt sử dụng" });
    }

    const hasVoucher = await userVouchersService.checkUserHasVoucher(
      userId,
      voucher.id
    );
    if (hasVoucher) {
      return res
        .status(400)
        .json({ success: false, message: "Bạn đã lưu mã giảm giá này rồi" });
    }

    const assignment = await userVouchersService.saveUserVoucher(
      userId,
      voucher.id
    );
    res.status(201).json({
      success: true,
      message: "Lưu mã giảm giá thành công",
      data: assignment,
    });
  } catch (error) {
    next(error);
  }
};

exports.claimVoucher = async (req, res, next) => {
  try {
    const { code } = req.body;
    const userId = req.user.id;
    const voucher = await vouchersService.getVoucherByCode(code);
    if (!voucher) {
      return res
        .status(404)
        .json({ success: false, message: "Mã giảm giá không tồn tại" });
    }

    if (voucher.status !== "Active") {
      return res
        .status(400)
        .json({ success: false, message: "Mã giảm giá không khả dụng" });
    }
    const now = new Date();
    if (
      now < new Date(voucher.start_date) ||
      now > new Date(voucher.end_date)
    ) {
      return res.status(400).json({
        success: false,
        message: "Mã giảm giá chưa bắt đầu hoặc đã hết hạn",
      });
    }
    if (voucher.used_count >= voucher.total_count) {
      return res
        .status(400)
        .json({ success: false, message: "Mã giảm giá đã hết lượt sử dụng" });
    }

    const hasVoucher = await userVouchersService.checkUserHasVoucherByCode(
      userId,
      voucher.code
    );
    if (hasVoucher) {
      return res
        .status(400)
        .json({ success: false, message: "Bạn đã lưu mã giảm giá này rồi" });
    }

    const assignment = await userVouchersService.claimVoucher(
      userId,
      voucher.code
    );
    res.status(201).json({
      success: true,
      message: "Lưu mã giảm giá thành công",
      data: assignment,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteUserVoucher = async (req, res, next) => {
  try {
    const success = await userVouchersService.deleteUserVoucher(req.params.id);
    if (!success) {
      return res
        .status(404)
        .json({ success: false, message: "Không tìm thấy" });
    }
    res.status(200).json({ success: true, message: "Xóa thành công" });
  } catch (error) {
    next(error);
  }
};
