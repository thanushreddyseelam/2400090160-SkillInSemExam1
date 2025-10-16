import React, { useState, useEffect } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.className = savedTheme;
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: theme === "light" ? "#f0f0f0" : "#222",
      color: theme === "light" ? "#000" : "#fff",
      transition: "0.3s"
    }}>
      <button 
        onClick={toggleTheme}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          borderRadius: "8px",
          backgroundColor: theme === "light" ? "#000" : "#fff",
          color: theme === "light" ? "#fff" : "#000",
          border: "none",
          fontSize: "16px"
        }}
      >
        Switch to {theme === "light" ? "Dark" : "Light"} Theme
      </button>
    </div>
  );
}
