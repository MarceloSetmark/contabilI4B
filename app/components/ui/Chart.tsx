// app/components/ui/Chart.tsx
"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

type ChartProps = {
  data: { name: string; value: number }[];
  color?: string;
  className?: string;
};

export default function Chart({ data, color = "#2563eb", className }: ChartProps) {
  return (
    <div className={cn("w-full h-64", className)}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}


/* 🧠 Exemplo de uso:

<Chart
  data={[
    { name: "Jan", value: 120 },
    { name: "Feb", value: 200 },
    { name: "Mar", value: 150 },
    { name: "Apr", value: 300 },
  ]}
/> */