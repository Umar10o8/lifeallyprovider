import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

const data = [
  { name: "Sun", value: 4 },
  { name: "Mon", value: 6 },
  { name: "Tue", value: 5 },
  { name: "Wed", value: 8 },
  { name: "Thu", value: 7 },
  { name: "Fri", value: 9 },
  { name: "Sat", value: 6 },
];

const WeeklySessionsChart = () => {
  return (
    <Card className="p-6 mt-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Weekly Sessions</h3>
        <button className="text-sm text-muted-foreground hover:text-foreground">Last Week</button>
      </div>
      
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="name" 
            stroke="hsl(var(--muted-foreground))"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="hsl(var(--muted-foreground))"
            style={{ fontSize: '12px' }}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="hsl(var(--cyan))" 
            strokeWidth={3}
            dot={{ fill: "hsl(var(--cyan))", r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default WeeklySessionsChart;
