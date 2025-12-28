const tourDeparturesService = require("../services/tourDeparturesService");

exports.getDepartures = async (req, res, next) => {
    try {
        const departures = await tourDeparturesService.getDeparturesByTourId(req.params.tourId);
        res.status(200).json({
            success: true,
            message: "Lấy danh sách lịch khởi hành thành công",
            data: departures
        });
    } catch (error) {
        next(error);
    }
};

exports.createDeparture = async (req, res, next) => {
    try {
        const newDeparture = await tourDeparturesService.createDeparture(req.params.tourId, req.body);
        res.status(201).json({
            success: true,
            message: "Thêm lịch khởi hành thành công",
            data: newDeparture
        });
    } catch (error) {
        next(error);
    }
};

exports.updateDeparture = async (req, res, next) => {
    try {
        const updatedDeparture = await tourDeparturesService.updateDeparture(req.params.id, req.body);
        if (!updatedDeparture) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy lịch khởi hành",
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Cập nhật lịch khởi hành thành công",
            data: updatedDeparture
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteDeparture = async (req, res, next) => {
    try {
        const success = await tourDeparturesService.deleteDeparture(req.params.id);
        if (!success) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy lịch khởi hành để xóa",
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Xóa lịch khởi hành thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteAllDepartures = async (req, res, next) => {
    try {
        await tourDeparturesService.deleteAllDeparturesByTourId(req.params.tourId);
        res.status(200).json({
            success: true,
            message: "Xóa tất cả lịch khởi hành của tour thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};
