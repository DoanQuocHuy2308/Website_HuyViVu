const tourPricesService = require("../services/tourPricesService");

exports.getPrices = async (req, res, next) => {
    try {
        const prices = await tourPricesService.getPricesByDepartureId(req.params.departureId);
        res.status(200).json({
            success: true,
            message: "Lấy danh sách bảng giá thành công",
            data: prices
        });
    } catch (error) {
        next(error);
    }
};

exports.createPrice = async (req, res, next) => {
    try {
        const newPrice = await tourPricesService.createPrice(req.params.departureId, req.body);
        res.status(201).json({
            success: true,
            message: "Thêm bảng giá thành công",
            data: newPrice
        });
    } catch (error) {
        next(error);
    }
};

exports.updatePrice = async (req, res, next) => {
    try {
        const updatedPrice = await tourPricesService.updatePrice(req.params.id, req.body);
        if (!updatedPrice) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy bảng giá",
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Cập nhật bảng giá thành công",
            data: updatedPrice
        });
    } catch (error) {
        next(error);
    }
};

exports.deletePrice = async (req, res, next) => {
    try {
        const success = await tourPricesService.deletePrice(req.params.id);
        if (!success) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy bảng giá để xóa",
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Xóa bảng giá thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};
