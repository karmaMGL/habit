"use client";

import { BarChart, Bar, XAxis, ResponsiveContainer, Cell, Tooltip } from "recharts";

interface HabitChartProps {
  data: { day: string; completed: number; date: string }[];
  color: string;
}

export function HabitChart({ data, color }: HabitChartProps) {
  return (
    <div className="h-48 w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis 
            dataKey="day" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: 'currentColor', fontSize: 12, opacity: 0.4 }}
          />
          <Tooltip 
            cursor={{ fill: 'transparent' }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-white dark:bg-zinc-800 p-2 rounded-lg shadow-lg border border-forest/5 text-xs font-bold">
                    {payload[0].value === 1 ? 'Completed' : 'Missed'}
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="completed" radius={[4, 4, 4, 4]}>
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.completed === 1 ? color : `${color}20`} 
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
