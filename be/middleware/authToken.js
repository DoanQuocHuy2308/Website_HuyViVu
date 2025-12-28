const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.verifyToken = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token)
    return res
      .status(401)
      .send({ message: "Không có token, truy cập bị từ chối!" });
  try {
    const decoded = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET);
    req.user = decoded;
    console.log(req.user);
    next();
  } catch (err) {
    res.status(403).send({ message: "Token không hợp lệ hoặc đã hết hạn!" });
  }
};
exports.verifyTokenAdmin = (req, res, next) => {
  const role = req.user.role;
  if (role === "Admin" || role === "admin") {
    next();
  } else {
    return res.status(403).send({ message: "Bạn không có quyền truy cập" });
  }
};

exports.verifyTokenStaff = (req, res, next) => {
  const role = req.user.role;
  if (
    role === "staff" ||
    role === "Staff" ||
    role === "admin" ||
    role === "Admin"
  ) {
    next();
  } else {
    return res.status(403).send({ message: "Bạn không có quyền truy cập" });
  }
};
