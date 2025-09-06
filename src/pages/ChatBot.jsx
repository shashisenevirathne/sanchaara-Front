// ChatBot.js
import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import "./ChatBot.css";

const ChatBot = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const toggleChat = () => setIsOpen(!isOpen);

  // Scroll to latest message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // Normalize language code
  const normalizeLang = (lang) => {
    if (!lang) return "en";
    if (lang.startsWith("si")) return "si";
    if (lang.startsWith("ta")) return "ta";
    return "en";
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    const lang = normalizeLang(i18n.language);

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        message: input,
        lang: lang,
      });

      const botMsg = {
        text: res.data?.response || t("botDefault"),
        image_urls: res.data?.image_urls || [],
        sender: "bot",
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        { text: t("errorServer"), sender: "bot", image_urls: [] },
      ]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="chatbot-container">
      {/* Floating Button */}
      <button className="chatbot-toggle" onClick={toggleChat}>
        💬
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <span>{t("travelAssistant")}</span>
            <button className="close-btn" onClick={toggleChat}>
              ✖
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-msg ${msg.sender}`}>
                <div className="chat-bubble">
                  <p>{msg.text}</p>
                  {msg.image_urls && msg.image_urls.length > 0 && (
                    <div className="chat-images">
                      {msg.image_urls.map((url, i) => (
                        <img
                          key={i}
                          src={url}
                          alt="destination"
                          className="chat-img"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={t("typeYourMessage")}
            />
            <button onClick={sendMessage}>➤</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
