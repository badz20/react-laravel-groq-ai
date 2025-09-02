import React, { useState, useRef } from "react";
import { askChatbot } from "../api/aibotService";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const toggleChat = () => setIsOpen(!isOpen);

  // Play bot voice
  const speak = (text) => {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.pitch = 1;
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  };

  // Stop bot voice
  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Add typing placeholder
    const typingId = Date.now();
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: "<em>Typing...</em>", id: typingId },
    ]);

    try {
      const response = await askChatbot(userMessage.text);
      const botMessage = { sender: "bot", text: response.data.answer };

      // Remove typing + add bot response
      setMessages((prev) =>
        prev.filter((msg) => msg.id !== typingId).concat(botMessage)
      );
    } catch (error) {
      setMessages((prev) =>
        prev.filter((msg) => msg.id !== typingId).concat({
          sender: "bot",
          text: "⚠️ Error: Unable to fetch response.",
        })
      );
    }

    // Auto scroll
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div id="chat-widget" className="chat-widget">
      <button id="chat-toggle" className="chat-toggle" onClick={toggleChat}>
        <i className="fas fa-comments"></i>
      </button>

      {isOpen && (
        <div id="chat-popup" className="chat-popup">
          <div className="chat-header">
            <h5 className="m-0">AI Assistant</h5>
            <button className="close-btn" onClick={toggleChat}>
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div className="chat-body">
            <div id="messages">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`message-container ${
                    msg.sender === "user" ? "user-message-container" : ""
                  }`}
                >
                  <div
                    className={`avatar ${
                      msg.sender === "user" ? "user-avatar" : "bot-avatar"
                    }`}
                  >
                    <i
                      className={`fas ${
                        msg.sender === "user" ? "fa-user" : "fa-robot"
                      }`}
                    ></i>
                  </div>

                  <div
                    className={`message ${
                      msg.sender === "user" ? "user-message" : "bot-message"
                    }`}
                    dangerouslySetInnerHTML={{ __html: msg.text }}
                  ></div>

                  {/* Play and Stop buttons for bot messages */}
                  {msg.sender === "bot" && (
                    <div
                      style={{
                        display: "inline-flex",
                        gap: "4px",
                        marginLeft: "8px",
                      }}
                    >
                      <button
                        onClick={() =>
                          speak(msg.text.replace(/<[^>]+>/g, ""))
                        }
                        style={{
                          padding: "2px 6px",
                          fontSize: "12px",
                          cursor: "pointer",
                          borderRadius: "4px",
                          border: "none",
                          backgroundColor: "#007bff",
                          color: "#fff",
                        }}
                      >
                        🔊 Play
                      </button>
                      <button
                        onClick={stopSpeaking}
                        style={{
                          padding: "2px 6px",
                          fontSize: "12px",
                          cursor: "pointer",
                          borderRadius: "4px",
                          border: "none",
                          backgroundColor: "#dc3545",
                          color: "#fff",
                        }}
                      >
                        ⏹ Stop
                      </button>
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="chat-footer">
            <textarea
              id="user-input"
              placeholder="Type your message..."
              rows="1"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
            ></textarea>
            <button onClick={sendMessage}>
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
