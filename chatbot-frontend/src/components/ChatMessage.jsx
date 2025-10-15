import React, { useEffect, useState } from "react";

const ChatMessage = ({ sender, text }) => {
  const [displayedText, setDisplayedText] = useState("");
  const isUser = sender === "user";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.substring(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, 25); 
    return () => clearInterval(interval);
  }, [text]);

  return (
    <div className={`chat-message ${isUser ? "user" : "ai"}`}>
      <div className="bubble fade-in">{displayedText}</div>
    </div>
  );
};

export default ChatMessage;
