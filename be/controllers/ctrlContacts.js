const contactsService = require("../services/contactsService");

/**
 * Create new contact (Public)
 */
exports.createContact = async (req, res, next) => {
    try {
        const contact = await contactsService.createContact(req.body);
        res.status(201).json({
            success: true,
            message: "Gửi liên hệ thành công",
            data: contact
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get all contacts (Admin)
 */
exports.getAllContacts = async (req, res, next) => {
    try {
        const list = await contactsService.getAllContacts();
        res.status(200).json({
            success: true,
            message: "Lấy danh sách liên hệ thành công",
            data: list
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Get contact by ID (Admin)
 */
exports.getContactById = async (req, res, next) => {
    try {
        const contact = await contactsService.getContactById(req.params.id);
        if (!contact) {
            return res.status(404).json({ success: false, message: "Không tìm thấy liên hệ" });
        }
        res.status(200).json({
            success: true,
            data: contact
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Update contact status (Admin)
 */
exports.updateContactStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        if (!status) return res.status(400).json({ success: false, message: "Thiếu trạng thái" });

        const contact = await contactsService.updateContactStatus(req.params.id, status);
        if (!contact) {
            return res.status(404).json({ success: false, message: "Không tìm thấy liên hệ" });
        }

        res.status(200).json({
            success: true,
            message: "Cập nhật trạng thái thành công",
            data: contact
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Delete contact (Admin)
 */
exports.deleteContact = async (req, res, next) => {
    try {
        const result = await contactsService.deleteContact(req.params.id);
        if (!result) {
            return res.status(404).json({ success: false, message: "Không tìm thấy liên hệ" });
        }
        res.status(200).json({
            success: true,
            message: "Xóa liên hệ thành công"
        });
    } catch (error) {
        next(error);
    }
};
