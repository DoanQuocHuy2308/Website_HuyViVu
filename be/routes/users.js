var express = require("express");
var router = express.Router();
var ctrlUsers = require("../controllers/ctrlUsers");
const {
  verifyToken,
  verifyTokenAdmin,
  verifyTokenStaff,
} = require("../middleware/authToken");
const { upload } = require("../middleware/upload");

router.get("/", verifyToken, verifyTokenStaff, ctrlUsers.getUsers);
router.get("/:id", verifyToken, verifyTokenStaff, ctrlUsers.getUser);
router.post(
  "/add",
  verifyToken,
  upload.single("avatar"),
  verifyTokenAdmin,
  ctrlUsers.createUser
);
router.put("/update/:id", verifyToken, upload.single("avatar"), ctrlUsers.updateUser);
router.put("/change-password/:id", verifyToken, ctrlUsers.changePassword);
router.delete(
  "/delete/:id",
  verifyToken,
  verifyTokenAdmin,
  ctrlUsers.deleteUser
);

module.exports = router;
