const userPointsService = require("../services/userPointsService");

exports.getMyHistory = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const history = await userPointsService.getPointsHistory(userId);
        res.status(200).json({
            success: true,
            message: "Lấy lịch sử điểm thưởng thành công",
            data: history
        });
    } catch (error) {
        next(error);
    }
};

exports.getMyBalance = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const balance = await userPointsService.getCurrentBalance(userId);
        res.status(200).json({
            success: true,
            message: "Lấy số dư điểm thưởng thành công",
            data: { balance }
        });
    } catch (error) {
        next(error);
    }
};

exports.addPoints = async (req, res, next) => {
    try {
        const data = req.body; // Expects { user_id, points, reason }
        // Validation could be added here
        
        const transaction = await userPointsService.createTransaction(data);
        res.status(201).json({
            success: true,
            message: "Giao dịch điểm thưởng thành công",
            data: transaction
        });
    } catch (error) {
        next(error);
    }
};
