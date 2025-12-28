const initModels = require("../models/init-models");
const { sequelize } = require("../config/database");
const { users } = initModels(sequelize);
const { hashPassword } = require("../middleware/hashPassword");
const { deleteFile } = require("../middleware/upload");
const crypto = require("crypto");
exports.getAllUsers = async () => {
  return await users.findAll();
};
exports.getUserById = async (id) => {
  const user = await users.findByPk(id);
  if (user) {
    const userResponse = user.toJSON();
    delete userResponse.password;
    return userResponse;
  }
  return null;
};
exports.createUser = async (userData) => {
  const hashedPwd = await hashPassword(userData.password);
  userData.id = crypto.randomUUID();
  userData.password = hashedPwd;
  return await users.create(userData);
};
exports.updateUser = async (id, userData) => {
  const user = await users.findByPk(id);
  if (user) {
    if (!userData || Object.keys(userData).length === 0) {
      return user;
    }

    // Handle avatar update: if new avatar is provided, delete the old one
    if (userData.avatar && user.avatar && userData.avatar !== user.avatar) {
      deleteFile(user.avatar);
    }

    const updateData = {};
    for (const key in userData) {
      if (
        userData[key] !== null &&
        userData[key] !== undefined &&
        userData[key] !== ""
      ) {
        if (key === "password") {
          if (userData.password !== user.password) {
            const hashedPwd = await hashPassword(userData.password);
            updateData.password = hashedPwd;
          }
        } else {
          updateData[key] = userData[key];
        }
      }
    }
    if (Object.keys(updateData).length > 0) {
      await user.update(updateData);
    }

    // Return user without password
    const userResponse = user.toJSON();
    delete userResponse.password;
    return userResponse;
  }
  return null;
};
exports.deleteUser = async (id) => {
  const user = await users.findByPk(id);
  if (user) {
    // Delete avatar file if it exists
    if (user.avatar) {
      deleteFile(user.avatar);
    }
    await user.destroy();
    return true;
  }
  return false;
};

exports.changePassword = async (id, currentPassword, newPassword) => {
  const user = await users.findByPk(id);

  if (!user) {
    return {
      success: false,
      message: "Không tìm thấy người dùng",
    };
  }

  // Verify current password
  const bcrypt = require("bcrypt");
  const isMatch = await bcrypt.compare(currentPassword, user.password);

  if (!isMatch) {
    return {
      success: false,
      message: "Mật khẩu hiện tại không đúng",
    };
  }

  // Hash and update new password
  const hashedNewPassword = await hashPassword(newPassword);
  await user.update({ password: hashedNewPassword });

  return {
    success: true,
    message: "Đổi mật khẩu thành công",
  };
};
