"use client";

export default function MoodSelector({ onSelect }) {
  const moods = ["😊 Happy", "😐 Neutral", "😢 Sad", "😡 Angry"];

  return (
    <div>
      <h2>How are you feeling today?</h2>
      {moods.map((m) => (
        <button key={m} onClick={() => onSelect(m)}>
          {m}
        </button>
      ))}
    </div>
  );
}
