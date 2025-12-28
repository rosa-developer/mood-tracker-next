"use client";

import { useState } from "react";
import MoodSelector from "./MoodSelector";
import MoodDisplay from "./MoodDisplay";

export default function MoodClient() {
  const [mood, setMood] = useState("");

  async function saveMood(selectedMood) {
    setMood(selectedMood);

    await fetch("/api/mood", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mood: selectedMood }),
    });
  }

  return (
    <div>
      <MoodSelector onSelect={saveMood} />
      {mood && <MoodDisplay mood={mood} />}
    </div>
  );
}
