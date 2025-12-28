const guidesService = require("../services/guidesService");
exports.getAllGuides = async (req, res, next) => {
    try {
        const list = await guidesService.getAllGuides();
        res.status(200).json({
            success: true,
            message: "Lấy danh sách hướng dẫn viên thành công",
            data: list
        });
    } catch (error) {
        next(error);
    }
};
exports.getGuide = async (req, res, next) => {
    try {
        const guide = await guidesService.getGuideById(req.params.id);
        if (!guide) {
            return res.status(404).json({ success: false, message: "Không tìm thấy hướng dẫn viên" });
        }
        res.status(200).json({
            success: true,
            data: guide
        });
    } catch (error) {
        next(error);
    }
};
exports.createGuide = async (req, res, next) => {
    try {
        const newGuide = await guidesService.createGuide(req.body);
        res.status(201).json({
            success: true,
            message: "Thêm hướng dẫn viên thành công",
            data: newGuide
        });
    } catch (error) {
        next(error);
    }
};
exports.updateGuide = async (req, res, next) => {
    try {
        const updated = await guidesService.updateGuide(req.params.id, req.body);
        if (!updated) {
            return res.status(404).json({ success: false, message: "Không tìm thấy hướng dẫn viên" });
        }
        res.status(200).json({
            success: true,
            message: "Cập nhật thành công",
            data: updated
        });
    } catch (error) {
        next(error);
    }
};
exports.deleteGuide = async (req, res, next) => {
    try {
        const success = await guidesService.deleteGuide(req.params.id);
        if (!success) {
            return res.status(404).json({ success: false, message: "Không tìm thấy hướng dẫn viên" });
        }
        res.status(200).json({
            success: true,
            message: "Xóa thành công"
        });
    } catch (error) {
        next(error);
    }
};