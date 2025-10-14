import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import CameraFeed from "./components/CameraFeed";
import EmotionDisplay from "./components/EmotionDisplay";
import Dashboard from "./components/Dashboard";

function App() {
  const [emotion, setEmotion] = useState(null);
  const [history, setHistory] = useState([]);
  const [active, setActive] = useState("home");

  const handleEmotion = (newEmotions) => {
    if (Array.isArray(newEmotions)) {
      if (newEmotions.length > 0) {
        setEmotion(newEmotions[0]);
        const newHistory = [...history, ...newEmotions];
        setHistory(newHistory.slice(-10));
        localStorage.setItem("moodHistory", JSON.stringify(newHistory));
      } else {
        setEmotion(null);
      }
    } else if (newEmotions) {
      setEmotion(newEmotions);
      const newHistory = [...history, newEmotions];
      setHistory(newHistory.slice(-10));
      localStorage.setItem("moodHistory", JSON.stringify(newHistory));
    } else {
      setEmotion(null);
    }
  };

  return (
    <div className="min-h-screen bg-light text-dark">
      <Navbar active={active} setActive={setActive} />
      <div className="flex flex-col items-center p-4 sm:p-6">
        {active === "home" && (
          <div className={`flex flex-col items-center ${active === "home" ? "fade-in" : ""}`}>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 transition-all duration-300 hover:text-shadow-lg">Welcome to MoodMirror 🪞</h1>
            <CameraFeed onEmotionDetected={handleEmotion} />
            <EmotionDisplay emotion={emotion} />
          </div>
        )}

        {active === "dashboard" && (
          <div className={`w-full ${active === "dashboard" ? "fade-in" : ""}`}>
            <Dashboard emotionHistory={history} />
          </div>
        )}

        {active === "about" && (
          <div className={`max-w-xl text-center ${active === "about" ? "fade-in" : ""}`}>
            <h2 className="text-2xl sm:text-3xl font-semibold mb-6">About MoodMirror</h2>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed transition-all duration-300 hover:scale-105">
              MoodMirror helps you reflect on your emotions using AI-based facial
              recognition. Track your daily moods, discover trends, and receive
              positive feedback to boost your mental wellness.  
              <br />
              <br />
              Currently, MoodMirror can detect the following emotions: neutral, happy, sad, angry, fearful, disgusted, surprised, contempt, calm, and confused.
              <br />
              <br />
              (Note: Some emotions are still in development and may not be fully supported by the current model.)
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;