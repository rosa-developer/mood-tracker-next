"use client";

export default function MoodDisplay({ mood }) {
  return (
    <div>
      <h2>Your mood today:</h2>
      <p>{mood}</p>
    </div>
  );
}
