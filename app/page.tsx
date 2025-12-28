

import MoodClient from "./components/MoodClient";

export default function HomePage() {
  return (
    <div>
      <h1>Daily Mood Tracker</h1>
      <MoodClient />
    </div>
  );
}

// Removed duplicate default export
function Home() {
  return (
    <div>
      <h1>Welcome to Mood Tracker</h1>
    </div>
  );
}
