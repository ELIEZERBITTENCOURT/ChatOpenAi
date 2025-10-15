import React from "react";
import ChatContainer from "../components/ChatContainer";
import ThemeToggle from "../components/ThemeToggle";

const LandingPage = ({ theme, toggleTheme }) => {
  return (
    <div className={`landing-container ${theme}`}>
      <header className="header">
        <div className="header-top">
          <h1>Chat IA</h1>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
        <p>Converse com nossa inteligência artificial e explore o futuro da interação digital.</p>
      </header>

      <main className="chat-section">
        <ChatContainer />
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} ChatIA — Desenvolvido com React.js</p>
      </footer>
    </div>
  );
};

export default LandingPage;
