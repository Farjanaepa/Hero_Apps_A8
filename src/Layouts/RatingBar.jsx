import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function RatingChart() {
  const [ratingsData, setRatingsData] = useState([]);

  useEffect(() => {
    // Fetch JSON data from public folder
    fetch("/appData.json")
      .then((res) => res.json())
      .then((data) => setRatingsData(data.ratings))
      .catch((err) => console.error("Error loading JSON:", err));
  }, []);

  return (
    <div className="w-full p-4 bg-gray-50 rounded-xl shadow-sm">
      <h3 className="font-semibold text-lg mb-3">Ratings</h3>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart
          data={ratingsData}
          layout="vertical"
          margin={{ top: 10, right: 30, left: 60, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" />
          <YAxis dataKey="name" type="category" width={60} />
          <Tooltip />
          <Bar
            dataKey="count"
            fill="#FF9800"
            barSize={20}
            radius={[4, 4, 4, 4]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
