const AuthService = require("../services/authService");

exports.login = async (req, res, next) => {
  try {
    const user = await AuthService.login(req.body);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Sai tài khoản hoặc mật khẩu",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "Đăng nhập thành công",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

exports.register = async (req, res, next) => {
  try {
    const user = await AuthService.register(req.body);
    res.status(201).json({
      success: true,
      message: "Đăng ký thành công",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    if (error.message === "Email đã tồn tại trong hệ thống") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};

exports.registerEmployee = async (req, res, next) => {
  try {
    const user = await AuthService.registerEmployee(req.body);
    res.status(201).json({
      success: true,
      message: "Đăng ký nhân viên thành công",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    if (
      error.message === "Email đã tồn tại trong hệ thống" ||
      error.message.includes("Vai trò không hợp lệ")
    ) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};

exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng cung cấp email",
        data: null,
      });
    }

    const result = await AuthService.forgotPassword(email);

    if (result.success) {
      return res.status(200).json({
        success: true,
        message: result.message,
        data: null,
      });
    } else {
      return res.status(400).json({
        success: false,
        message: result.message,
        data: null,
      });
    }
  } catch (error) {
    next(error);
  }
};

exports.verifyOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng cung cấp email và mã OTP",
        data: null,
      });
    }

    const result = await AuthService.verifyOtp(email, otp);

    if (result.success) {
      return res.status(200).json({
        success: true,
        message: result.message,
        data: null,
      });
    } else {
      return res.status(400).json({
        success: false,
        message: result.message,
        data: null,
      });
    }
  } catch (error) {
    next(error);
  }
};

exports.resetPassword = async (req, res, next) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng cung cấp đầy đủ thông tin",
        data: null,
      });
    }

    const result = await AuthService.resetPassword(email, otp, newPassword);

    if (result.success) {
      return res.status(200).json({
        success: true,
        message: result.message,
        data: null,
      });
    } else {
      return res.status(400).json({
        success: false,
        message: result.message,
        data: null,
      });
    }
  } catch (error) {
    next(error);
  }
};
