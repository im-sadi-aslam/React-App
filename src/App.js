import React, { useState } from "react";
import AuthForm from "./components/AuthForm";
import "./App.css";
import './App.css';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  return (
    <div className="app">
      {!isLoggedIn ? (
        <AuthForm onLogin={(name) => { setIsLoggedIn(true); setUserName(name); }} />
      ) : (
        <div className="dashboard">
          <h1>Welcome, {userName}! 🌟</h1>
          <p className="tagline">You’ve successfully logged in!</p>
          <button className="logout-btn" onClick={() => setIsLoggedIn(false)}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default App;
