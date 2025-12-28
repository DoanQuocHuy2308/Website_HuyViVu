const chatbotService = require("../services/chatbotService");

/**
 * Send message to chatbot
 * POST /api/chatbot/message
 */
exports.sendMessage = async (req, res, next) => {
  try {
    console.log("Chatbot message received:", req.body);
    const { message } = req.body;
    const userId = req.user?.id || "guest";

    if (!message) {
      console.log("No message provided");
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    console.log(`Processing message from user ${userId}: ${message}`);
    const response = await chatbotService.sendMessage(userId, message);
    console.log("Chatbot response:", response);

    res.status(200).json({
      success: true,
      data: response,
    });
  } catch (error) {
    console.error("Chatbot controller error:", error);
    console.error("Error stack:", error.stack);
    res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

/**
 * Clear conversation history
 * DELETE /api/chatbot/history
 */
exports.clearHistory = async (req, res, next) => {
  try {
    const userId = req.user?.id || "guest";

    const result = chatbotService.clearHistory(userId);

    res.status(200).json({
      success: true,
      message: "Conversation history cleared",
      data: result,
    });
  } catch (error) {
    console.error("Clear history error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};
