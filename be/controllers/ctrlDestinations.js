const destinationsService = require("../services/destinationsService");

exports.getDestinations = async (req, res, next) => {
    try {
        const destinations = await destinationsService.getAllDestinations();
        res.status(200).json({
            success: true,
            message: "Lấy danh sách điểm đến thành công",
            data: destinations
        });
    } catch (error) {
        next(error);
    }
};

exports.getDestination = async (req, res, next) => {
    try {
        const destination = await destinationsService.getDestinationById(req.params.id);
        if (!destination) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy điểm đến có ID: ${req.params.id}`,
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Lấy thông tin điểm đến thành công",
            data: destination
        });
    } catch (error) {
        next(error);
    }
};

exports.createDestination = async (req, res, next) => {
    try {
        if (req.file) {
            req.body.image = "/images/" + req.file.filename;
        }
        const newDestination = await destinationsService.createDestination(req.body);
        res.status(201).json({
            success: true,
            message: "Tạo điểm đến thành công",
            data: newDestination
        });
    } catch (error) {
        next(error);
    }
};

exports.updateDestination = async (req, res, next) => {
    try {
        if (req.file) {
            req.body.image = "/images/" + req.file.filename;
        }
        const updatedDestination = await destinationsService.updateDestination(req.params.id, req.body);
        if (!updatedDestination) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy điểm đến có ID: ${req.params.id}`,
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Cập nhật điểm đến thành công",
            data: updatedDestination
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteDestination = async (req, res, next) => {
    try {
        const success = await destinationsService.deleteDestination(req.params.id);
        if (!success) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy điểm đến có ID: ${req.params.id}`,
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Xóa điểm đến thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};
