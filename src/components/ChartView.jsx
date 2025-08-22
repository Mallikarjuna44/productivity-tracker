import React from "react";
import { PieChart, Pie, Tooltip, Cell } from "recharts";

export default function ChartView({ siteTimes }) {
  const data = Object.entries(siteTimes).map(([site, time]) => ({
    name: site,
    value: Math.round(time / 1000 / 60)
  }));

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f50"];

  return (
    <div>
      <h3>Visualization</h3>
      <PieChart width={250} height={250}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={80}
          fill="#8884d8"
          label
        >
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}
