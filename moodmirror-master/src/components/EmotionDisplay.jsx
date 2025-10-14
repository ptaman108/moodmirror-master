import React from "react";

const moodMessages = {
  happy: "You're glowing today! Keep smiling 😊",
  sad: "It’s okay to feel low sometimes 🌧️ Take a deep breath.",
  angry: "Breathe. Let’s take a short break 😤💨",
  surprised: "Wow! Something exciting happened? 😲",
  neutral: "Chill vibes. Stay balanced 😌",
  fearful: "It's alright to be scared. You are safe here. 😨",
  disgusted: "That's not a pleasant feeling. Let's move on. 🤢",
};

const moodEmojis = {
  happy: "😊",
  sad: "😢",
  angry: "😠",
  surprised: "😮",
  neutral: "😐",
  fearful: "😨",
  disgusted: "🤢",
};

export default function EmotionDisplay({ emotion }) {
  return (
    <div className="text-center mt-4">
      <div
        className={`text-6xl sm:text-7xl md:text-8xl mb-4 transition-transform duration-300 ${emotion ? "scale-110" : ""}`}>
        {moodEmojis[emotion] || "❓"}
      </div>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold capitalize text-dark">{emotion || "–"}</h2>
      <p className="text-base sm:text-lg text-dark mt-2">
        {moodMessages[emotion] || "Let’s see how you’re feeling today."}
      </p>
    </div>
  );
}
