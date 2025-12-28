const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { users: User } = initModels(sequelize);
const { hashPassword, comparePassword } = require("../middleware/hashPassword");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const crypto = require("crypto");

exports.register = async (userData) => {
  const existingUser = await User.findOne({ where: { email: userData.email } });
  if (existingUser) {
    throw new Error("Email đã tồn tại trong hệ thống");
  }

  const hashedPwd = await hashPassword(userData.password);

  const newUser = {
    id: crypto.randomUUID(),
    name: userData.name,
    email: userData.email,
    password: hashedPwd,
    phone: userData.phone,
    address: userData.address,
    sex: userData.sex,
    country: userData.country || "Việt Nam",
    role: "Customer",
    status: "Active",
    avatar: userData.avatar || null,
  };

  return await User.create(newUser);
};

exports.registerEmployee = async (userData) => {
  if (!["Staff", "Guide", "staff", "guide"].includes(userData.role)) {
    throw new Error("Vai trò không hợp lệ. Chỉ chấp nhận Staff hoặc Guide.");
  }

  const existingUser = await User.findOne({ where: { email: userData.email } });
  if (existingUser) {
    throw new Error("Email đã tồn tại trong hệ thống");
  }

  const hashedPwd = await hashPassword(userData.password);

  const newUser = {
    id: crypto.randomUUID(),
    name: userData.name,
    email: userData.email,
    password: hashedPwd,
    phone: userData.phone,
    address: userData.address,
    sex: userData.sex,
    country: userData.country || "Việt Nam",
    role: userData.role,
    status: "Active",
    avatar: userData.avatar || null,
  };

  return await User.create(newUser);
};

exports.login = async (userData) => {
  const user = await User.findOne({ where: { email: userData.email } });
  if (user) {
    const isMatch = await comparePassword(userData.password, user.password);
    if (isMatch) {
      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );
      return { user, token };
    }
  }
  return null;
};

exports.forgotPassword = async (email) => {
  const user = await User.findOne({ where: { email: email } });
  if (!user) {
    return { success: false, message: "Email không tồn tại trong hệ thống." };
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  const cacheKey = `otp_${email}`;
  const cache = require("../utils/cache");
  const { sendEmail } = require("../middleware/email");

  const successCache = cache.set(cacheKey, otp);

  if (!successCache) {
    return { success: false, message: "Lỗi hệ thống khi tạo OTP." };
  }

  // Send email
  const subject = "Mã xác thực quên mật khẩu - Huy Vi Vu Travel";
  const message = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #4CAF50;">Xin chào ${user.name},</h2>
            <p>Bạn đã yêu cầu đặt lại mật khẩu cho tài khoản của mình.</p>
            <p>Đây là mã xác thực OTP của bạn:</p>
            <h1 style="color: #333; letter-spacing: 5px; background-color: #f4f4f4; padding: 10px; text-align: center;">${otp}</h1>
            <p>Mã này sẽ hết hạn sau 5 phút.</p>
            <p>Nếu bạn không yêu cầu điều này, vui lòng bỏ qua email này.</p>
            <hr>
            <p style="font-size: 12px; color: #777;">Huy Vi Vu Travel Team</p>
        </div>
    `;

  const emailSent = await sendEmail(email, subject, message);

  if (emailSent) {
    return { success: true, message: "Mã OTP đã được gửi đến email của bạn." };
  } else {
    return {
      success: false,
      message: "Gửi email thất bại. Vui lòng thử lại sau.",
    };
  }
};

exports.verifyOtp = async (email, otp) => {
  const cacheKey = `otp_${email}`;
  const cache = require("../utils/cache");
  const cachedOtp = cache.get(cacheKey);

  if (!cachedOtp) {
    return { success: false, message: "Mã OTP đã hết hạn hoặc không tồn tại." };
  }

  if (cachedOtp !== otp) {
    return { success: false, message: "Mã OTP không chính xác." };
  }

  return { success: true, message: "Xác thực OTP thành công." };
};

exports.resetPassword = async (email, otp, newPassword) => {
  // Verify OTP again to be sure
  const verifyResult = await this.verifyOtp(email, otp);
  if (!verifyResult.success) {
    return verifyResult;
  }

  const user = await User.findOne({ where: { email: email } });
  if (!user) {
    return { success: false, message: "Người dùng không tồn tại." };
  }

  const hashedPwd = await hashPassword(newPassword);

  // Update password
  user.password = hashedPwd;
  await user.save();
  const cacheKey = `otp_${email}`;
  const cache = require("../utils/cache");
  cache.del(cacheKey);

  return { success: true, message: "Đặt lại mật khẩu thành công." };
};
