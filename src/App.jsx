import React, { useEffect, useState } from "react";
import GoalSetter from "./components/GoalSetter.jsx";
import TimeTracker from "./components/TimeTracker.jsx";
import ChartView from "./components/ChartView.jsx";

function App() {
  const [siteTimes, setSiteTimes] = useState({});

  useEffect(() => {
    chrome.storage.local.get("siteTimes", data => {
      if (data.siteTimes) setSiteTimes(data.siteTimes);
    });

    const listener = changes => {
      if (changes.siteTimes) {
        setSiteTimes(changes.siteTimes.newValue);
      }
    };
    chrome.storage.onChanged.addListener(listener);

    return () => chrome.storage.onChanged.removeListener(listener);
  }, []);

  return (
    <div style={{ padding: "10px", width: "300px" }}>
      <h2 style={{ fontWeight: "bold" }}>Productivity Tracker</h2>
      <GoalSetter />
      <TimeTracker siteTimes={siteTimes} />
      <ChartView siteTimes={siteTimes} />
    </div>
  );
}

export default App;
