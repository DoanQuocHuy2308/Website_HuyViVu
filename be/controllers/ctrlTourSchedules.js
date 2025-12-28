const tourSchedulesService = require("../services/tourSchedulesService");

exports.getSchedules = async (req, res, next) => {
    try {
        const schedules = await tourSchedulesService.getSchedulesByTourId(req.params.tourId);
        res.status(200).json({
            success: true,
            message: "Lấy danh sách lịch trình thành công",
            data: schedules
        });
    } catch (error) {
        next(error);
    }
};

exports.createSchedule = async (req, res, next) => {
    try {
        const newSchedule = await tourSchedulesService.createSchedule(req.params.tourId, req.body);
        res.status(201).json({
            success: true,
            message: "Thêm lịch trình thành công",
            data: newSchedule
        });
    } catch (error) {
        next(error);
    }
};

exports.updateSchedule = async (req, res, next) => {
    try {
        const updatedSchedule = await tourSchedulesService.updateSchedule(req.params.id, req.body);
        if (!updatedSchedule) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy lịch trình",
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Cập nhật lịch trình thành công",
            data: updatedSchedule
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteSchedule = async (req, res, next) => {
    try {
        const success = await tourSchedulesService.deleteSchedule(req.params.id);
        if (!success) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy lịch trình để xóa",
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Xóa lịch trình thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteAllSchedules = async (req, res, next) => {
    try {
        await tourSchedulesService.deleteAllSchedulesByTourId(req.params.tourId);
        res.status(200).json({
            success: true,
            message: "Xóa tất cả lịch trình của tour thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};
