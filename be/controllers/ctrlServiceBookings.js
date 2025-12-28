const serviceBookingsService = require("../services/serviceBookingsService");

/**
 * Create new booking
 */
exports.createBooking = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { details, ...bookingData } = req.body;
        
        bookingData.user_id = userId;
        // Ensure status is valid or default
        if (!bookingData.status) bookingData.status = 'Pending';
        if (!bookingData.booking_date) bookingData.booking_date = new Date();

        const booking = await serviceBookingsService.createBooking(bookingData, details);

        res.status(201).json({
            success: true,
            message: "Đặt dịch vụ thành công",
            data: booking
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
        const bookings = await serviceBookingsService.getAllBookings();
        res.status(200).json({
            success: true,
            message: "Lấy danh sách đơn đặt dịch vụ thành công",
            data: bookings
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get my bookings (User)
 */
exports.getMyBookings = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const bookings = await serviceBookingsService.getMyBookings(userId);
        res.status(200).json({
            success: true,
            message: "Lấy danh sách đơn dịch vụ của bạn thành công",
            data: bookings
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get booking details
 */
exports.getBookingById = async (req, res, next) => {
    try {
        const booking = await serviceBookingsService.getBookingById(req.params.id);
        if (!booking) {
            return res.status(404).json({ success: false, message: "Không tìm thấy đơn dịch vụ" });
        }
        
        // Authorization check: Admin/Staff or Owner
        if (req.user.role !== 'admin' && req.user.role !== 'staff' && booking.user_id !== req.user.id) {
            return res.status(403).json({ success: false, message: "Không có quyền truy cập đơn hàng này" });
        }

        res.status(200).json({
            success: true,
            data: booking
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Update booking status
 */
exports.updateBookingStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        if (!status) return res.status(400).json({ success: false, message: "Thiếu trạng thái" });

        const booking = await serviceBookingsService.updateBookingStatus(req.params.id, status);
        if (!booking) {
            return res.status(404).json({ success: false, message: "Không tìm thấy đơn dịch vụ" });
        }

        res.status(200).json({
            success: true,
            message: "Cập nhật trạng thái thành công",
            data: booking
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Delete booking
 */
exports.deleteBooking = async (req, res, next) => {
    try {
        const result = await serviceBookingsService.deleteBooking(req.params.id);
        if (!result) {
            return res.status(404).json({ success: false, message: "Không tìm thấy đơn dịch vụ" });
        }

        res.status(200).json({
            success: true,
            message: "Xóa đơn dịch vụ thành công"
        });
    } catch (error) {
        next(error);
    }
};
