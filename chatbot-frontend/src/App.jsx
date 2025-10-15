import React, { useEffect, useState } from "react";
import LandingPage from "./pages/LandingPage";
import "./index.css";

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return <LandingPage theme={theme} toggleTheme={toggleTheme} />;
}

export default App;
