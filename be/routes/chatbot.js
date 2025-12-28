const express = require("express");
const router = express.Router();
const ctrlChatbot = require("../controllers/ctrlChatbot");

router.post("/message", ctrlChatbot.sendMessage);
router.delete("/history", ctrlChatbot.clearHistory);

module.exports = router;
