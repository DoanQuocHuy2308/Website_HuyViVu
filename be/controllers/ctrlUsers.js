const usersService = require("../services/usersService");
exports.getUsers = async (req, res, next) => {
  try {
    const users = await usersService.getAllUsers();
    if (!users || users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy người dùng nào",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "Lấy danh sách người dùng thành công",
      data: users,
      count: users.length,
    });
  } catch (error) {
    next(error);
  }
};
exports.getUser = async (req, res, next) => {
  try {
    const user = await usersService.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy người dùng có ID: ${req.params.id}`,
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "Lấy thông tin người dùng thành công",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
exports.createUser = async (req, res, next) => {
  try {
    if (req.file) {
      req.body.avatar = "/images/" + req.file.filename;
    }
    const newUser = await usersService.createUser(req.body);
    if (!newUser) {
      return res.status(400).json({
        success: false,
        message: "Tạo người dùng thất bại",
        data: null,
      });
    }
    res.status(201).json({
      success: true,
      message: "Tạo người dùng thành công",
      data: newUser,
    });
  } catch (error) {
    next(error);
  }
};
exports.updateUser = async (req, res, next) => {
  try {
    if (req.file) {
      req.body.avatar = "/images/" + req.file.filename;
    }
    const updatedUser = await usersService.updateUser(req.params.id, req.body);
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy người dùng có ID: ${req.params.id}`,
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "Cập nhật thông tin người dùng thành công",
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};
exports.deleteUser = async (req, res, next) => {
  try {
    const success = await usersService.deleteUser(req.params.id);
    if (!success) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy người dùng có ID: ${req.params.id}`,
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: `Xóa người dùng có ID: ${req.params.id} thành công`,
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng cung cấp đầy đủ thông tin",
        data: null,
      });
    }

    const result = await usersService.changePassword(
      req.params.id,
      currentPassword,
      newPassword
    );

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.message,
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      message: "Đổi mật khẩu thành công",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};
