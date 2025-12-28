const tourNotesService = require("../services/tourNotesService");

exports.getNotes = async (req, res, next) => {
    try {
        const notes = await tourNotesService.getNotesByTourId(req.params.tourId);
        res.status(200).json({
            success: true,
            message: "Lấy danh sách ghi chú thành công",
            data: notes
        });
    } catch (error) {
        next(error);
    }
};

exports.createNote = async (req, res, next) => {
    try {
        const newNote = await tourNotesService.createNote(req.params.tourId, req.body);
        res.status(201).json({
            success: true,
            message: "Thêm ghi chú thành công",
            data: newNote
        });
    } catch (error) {
        next(error);
    }
};

exports.updateNote = async (req, res, next) => {
    try {
        const updatedNote = await tourNotesService.updateNote(req.params.id, req.body);
        if (!updatedNote) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy ghi chú",
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Cập nhật ghi chú thành công",
            data: updatedNote
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteNote = async (req, res, next) => {
    try {
        const success = await tourNotesService.deleteNote(req.params.id);
        if (!success) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy ghi chú để xóa",
                data: null
            });
        }
        res.status(200).json({
            success: true,
            message: "Xóa ghi chú thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteAllNotes = async (req, res, next) => {
    try {
        await tourNotesService.deleteAllNotesByTourId(req.params.tourId);
        res.status(200).json({
            success: true,
            message: "Xóa tất cả ghi chú của tour thành công",
            data: null
        });
    } catch (error) {
        next(error);
    }
};
