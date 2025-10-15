import React, { useState } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";

const ChatContainer = () => {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Olá! Sou a IA do sistema. Como posso te ajudar hoje?" },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (message) => {
  if (!message.trim()) return;
  setMessages((prev) => [...prev, { sender: "user", text: message }]);
  setIsTyping(true);

  try {
    const response = await fetch("http://localhost:8080/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: "ai", text: data.reply }]);
    }, 1000);
  } catch (error) {
    console.error(error);
    setIsTyping(false);
    setMessages((prev) => [
      ...prev,
      { sender: "ai", text: "Erro ao conectar à IA. Verifique o servidor." },
    ]);
  }
};


  return (
    <div className="chat-container">
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <ChatMessage key={index} sender={msg.sender} text={msg.text} />
        ))}
        {isTyping && <TypingIndicator />}
      </div>
      <ChatInput onSend={handleSend} />
    </div>
  );
};

export default ChatContainer;
