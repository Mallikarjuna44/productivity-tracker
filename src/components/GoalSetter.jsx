import React, { useState } from "react";

export default function GoalSetter() {
  const [goal, setGoal] = useState("");

  const saveGoal = () => {
    chrome.storage.local.set({ dailyGoal: goal });
    alert("Daily goal saved!");
  };

  return (
    <div>
      <h3>Set Daily Goal</h3>
      <input
        type="text"
        value={goal}
        onChange={e => setGoal(e.target.value)}
        placeholder="Enter hours e.g. 4"
        style={{ width: "100%", padding: "5px", marginBottom: "5px" }}
      />
      <button
        onClick={saveGoal}
        style={{
          background: "blue",
          color: "white",
          padding: "5px 10px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Save Goal
      </button>
    </div>
  );
}
