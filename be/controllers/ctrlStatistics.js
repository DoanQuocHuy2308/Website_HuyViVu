const statisticsService = require("../services/statisticsService");

/**
 * Get overview statistics
 */
exports.getOverview = async (req, res, next) => {
  try {
    const stats = await statisticsService.getOverview();
    res.status(200).json({
      success: true,
      message: "Lấy thống kê tổng quan thành công",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get revenue statistics
 */
exports.getRevenueStats = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    const stats = await statisticsService.getRevenueStats(startDate, endDate);
    res.status(200).json({
      success: true,
      message: "Lấy thống kê doanh thu thành công",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get booking statistics
 */
exports.getBookingStats = async (req, res, next) => {
  try {
    const stats = await statisticsService.getBookingStats();
    res.status(200).json({
      success: true,
      message: "Lấy thống kê đặt chỗ thành công",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get top tours
 */
exports.getTopTours = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const stats = await statisticsService.getTopTours(limit);
    res.status(200).json({
      success: true,
      message: "Lấy danh sách tour phổ biến thành công",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get user statistics
 */
exports.getUserStats = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    const stats = await statisticsService.getUserStats(startDate, endDate);
    res.status(200).json({
      success: true,
      message: "Lấy thống kê người dùng thành công",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get voucher statistics
 */
exports.getVoucherStats = async (req, res, next) => {
  try {
    const stats = await statisticsService.getVoucherStats();
    res.status(200).json({
      success: true,
      message: "Lấy thống kê voucher thành công",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get monthly revenue
 */
exports.getMonthlyRevenue = async (req, res, next) => {
  try {
    const year = parseInt(req.query.year) || new Date().getFullYear();
    const stats = await statisticsService.getMonthlyRevenue(year);
    res.status(200).json({
      success: true,
      message: "Lấy thống kê doanh thu theo tháng thành công",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get payment statistics
 */
exports.getPaymentStats = async (req, res, next) => {
  try {
    const stats = await statisticsService.getPaymentStats();
    res.status(200).json({
      success: true,
      message: "Lấy thống kê thanh toán thành công",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get review statistics
 */
exports.getReviewStats = async (req, res, next) => {
  try {
    const stats = await statisticsService.getReviewStats();
    res.status(200).json({
      success: true,
      message: "Lấy thống kê đánh giá thành công",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get top customers
 */
exports.getTopCustomers = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const stats = await statisticsService.getTopCustomers(limit);
    res.status(200).json({
      success: true,
      message: "Lấy danh sách khách hàng tiềm năng thành công",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};
