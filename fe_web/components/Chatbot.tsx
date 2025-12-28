"use client";
import React, { useState, useRef, useEffect } from "react";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Toast } from "primereact/toast";
import { chatbotService, ChatMessage } from "@/services/chatbotService";
import { Image } from "primereact/image";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "bot",
      message:
        "Xin chào! Tôi là trợ lý du lịch của HuyViVu Travel. Tôi có thể giúp gì cho bạn? 😊",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const toast = useRef<Toast>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      role: "user",
      message: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    try {
      const botResponse = await chatbotService.sendMessage(inputMessage);
      setMessages((prev) => [...prev, botResponse]);
    } catch (error: any) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: error.message || "Không thể gửi tin nhắn",
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Format markdown text to HTML
  const formatMessage = (text: string) => {
    let formatted = text;

    // Bold: **text** -> <strong>text</strong>
    formatted = formatted.replace(
      /\*\*(.+?)\*\*/g,
      '<strong class="font-bold">$1</strong>'
    );

    // Italic: *text* -> <em>text</em>
    formatted = formatted.replace(/\*(.+?)\*/g, '<em class="italic">$1</em>');

    // Line breaks
    formatted = formatted.replace(/\n/g, "<br/>");

    return formatted;
  };

  const quickActions = [
    { label: "🔍 Tìm tour", message: "Tôi muốn tìm tour du lịch" },
    { label: "💰 Xem voucher", message: "Có mã giảm giá nào không?" },
    { label: "📍 Điểm đến", message: "Các điểm đến phổ biến" },
    { label: "❓ Hướng dẫn", message: "Làm sao để đặt tour?" },
  ];

  const handleQuickAction = (message: string) => {
    setInputMessage(message);
  };

  const handleClearHistory = async () => {
    try {
      await chatbotService.clearHistory();
      setMessages([
        {
          role: "bot",
          message:
            "Lịch sử trò chuyện đã được xóa. Bắt đầu cuộc trò chuyện mới nhé! 😊",
          timestamp: new Date(),
        },
      ]);
    } catch (error: any) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể xóa lịch sử",
      });
    }
  };

  return (
    <>
      <Toast ref={toast} />

      {/* Floating Chat Button - Enhanced Style */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-tr from-teal-500 via-teal-400 to-blue-500 text-white rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(20,184,166,0.5)] hover:scale-110 transition-all duration-300 z-50 flex items-center justify-center animate-bounce-slow group"
        >
          <i className="pi pi-comments text-2xl group-hover:rotate-12 transition-transform duration-300"></i>
        </button>
      )}

      {/* Chat Window - Modern Glassmorphism Design */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[400px] h-[650px] bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] z-50 flex flex-col overflow-hidden border border-white/20 animate-fade-in-up ring-1 ring-black/5">
          {/* Header - Gradient & Glass */}
          <div className="bg-gradient-to-r from-teal-600 via-teal-500 to-blue-600 p-5 flex items-center justify-between shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/30 shadow-inner p-0.5">
                <Image
                  src="/favicon.png"
                  alt="Avatar"
                  width="44"
                  height="44"
                  className="rounded-full"
                />
              </div>
              <div className="text-white">
                <h3 className="font-bold text-lg tracking-wide shadow-black/10 drop-shadow-sm">
                  VI VU AI
                </h3>
                <div className="flex items-center gap-1.5 opacity-90">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgb(74,222,128)]"></span>
                  <p className="text-xs font-medium">Sẵn sàng hỗ trợ</p>
                </div>
              </div>
            </div>
            <div className="flex gap-1 relative z-10 bg-white/20 p-1 rounded-full border border-white/20">
              <Button
                icon="pi pi-trash"
                className="w-8 h-8 rounded-full !text-white hover:bg-white/20 transition-all !p-0 !border-none focus:!shadow-none"
                onClick={handleClearHistory}
                tooltip="Xóa lịch sử"
                tooltipOptions={{ position: "bottom" }}
                text
              />
              <Button
                icon="pi pi-times"
                className="w-8 h-8 rounded-full !text-white hover:bg-white/20 transition-all !p-0 !border-none focus:!shadow-none"
                onClick={() => setIsOpen(false)}
                tooltip="Đóng"
                tooltipOptions={{ position: "bottom" }}
                text
              />
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-slate-50/50 scroll-smooth custom-scrollbar">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex w-full ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                } animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {msg.role === "bot" && (
                  <div className="w-8 h-8 mr-2 rounded-full overflow-hidden self-end mb-1 shadow-sm border border-gray-100 bg-white">
                    <Image
                      src="/favicon.png"
                      alt="Bot"
                      width="32"
                      height="32"
                    />
                  </div>
                )}

                <div
                  className={`max-w-[75%] px-5 py-3.5 shadow-md relative group ${
                    msg.role === "user"
                      ? "bg-gradient-to-br from-teal-500 to-blue-600 text-white rounded-2xl rounded-tr-none ml-10"
                      : "bg-white text-gray-800 rounded-2xl rounded-tl-none border border-gray-100 mr-10"
                  }`}
                >
                  <div
                    className={`text-[15px] leading-relaxed break-words ${
                      msg.role === "bot" ? "markdown-content" : ""
                    }`}
                    dangerouslySetInnerHTML={{
                      __html: formatMessage(msg.message),
                    }}
                  />
                  <p
                    className={`text-[10px] mt-1.5 text-right font-medium opacity-0 group-hover:opacity-70 transition-opacity ${
                      msg.role === "user" ? "text-teal-100" : "text-gray-400"
                    }`}
                  >
                    {new Date(msg.timestamp).toLocaleTimeString("vi-VN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start items-center gap-2 animate-fade-in">
                <div className="w-8 h-8 rounded-full overflow-hidden shadow-sm border border-gray-100 bg-white">
                  <Image src="/favicon.png" alt="Bot" width="32" height="32" />
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-none px-4 py-3 shadow-md flex gap-1.5 items-center h-10">
                  <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce [animation-delay:0.1s]"></div>
                  <div className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} className="h-2" />
          </div>

          {/* Quick Actions - Horizontal Scroll */}
          {messages.length <= 2 && (
            <div className="px-4 py-3 bg-white/80 backdrop-blur-sm border-t border-gray-100/50">
              <p className="text-xs font-semibold text-gray-400 mb-2 pl-1 uppercase tracking-wider">
                Gợi ý cho bạn:
              </p>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickAction(action.message)}
                    className="px-4 py-2 text-xs font-medium bg-white text-teal-700 rounded-xl hover:bg-teal-50 hover:text-teal-800 transition-all border border-teal-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 whitespace-nowrap active:scale-95"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-100 shadow-[0_-5px_20px_-10px_rgba(0,0,0,0.05)] z-20">
            <div className="flex gap-2 items-center bg-gray-50 p-1.5 rounded-[1.5rem] border border-gray-200 focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-100 transition-all shadow-inner">
              <InputText
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Nhập tin nhắn..."
                className="flex-1 bg-transparent border-none shadow-none focus:ring-0 ml-2 text-sm text-gray-700 placeholder-gray-400"
                disabled={isTyping}
              />
              <Button
                icon="pi pi-send"
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className={`w-10 h-10 rounded-full border-none shadow-md transition-all duration-300 ${
                  !inputMessage.trim()
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-gradient-to-r from-teal-500 to-blue-600 hover:shadow-lg hover:scale-105 active:scale-95"
                }`}
              />
            </div>
            <div className="text-center mt-2">
              <p className="text-[10px] text-gray-400">
                Powered by{" "}
                <span className="font-semibold text-teal-600">HuyViVu AI</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
