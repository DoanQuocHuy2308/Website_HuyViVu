var express = require("express");
var router = express.Router();
var ctrlRegions = require("../controllers/ctrlRegions");
const { verifyToken, verifyTokenStaff } = require("../middleware/authToken");

router.get("/", ctrlRegions.getRegions);
router.get("/:id", ctrlRegions.getRegion);
router.post("/add", verifyToken, verifyTokenStaff, ctrlRegions.createRegion);
router.put(
  "/update/:id",
  verifyToken,
  verifyTokenStaff,
  ctrlRegions.updateRegion
);
router.delete(
  "/delete/:id",
  verifyToken,
  verifyTokenStaff,
  ctrlRegions.deleteRegion
);

module.exports = router;
