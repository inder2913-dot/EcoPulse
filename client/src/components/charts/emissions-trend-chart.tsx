import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface EmissionsTrendChartProps {
  data?: any[];
}

export default function EmissionsTrendChart({ data }: EmissionsTrendChartProps) {
  // Mock data for demonstration - in real app this would come from props
  const mockData = [
    { month: 'Jan', emissions: 245, target: 250 },
    { month: 'Feb', emissions: 220, target: 245 },
    { month: 'Mar', emissions: 210, target: 240 },
    { month: 'Apr', emissions: 235, target: 235 },
    { month: 'May', emissions: 225, target: 230 },
    { month: 'Jun', emissions: 240, target: 225 },
    { month: 'Jul', emissions: 230, target: 220 },
    { month: 'Aug', emissions: 225, target: 215 },
    { month: 'Sep', emissions: 215, target: 210 },
    { month: 'Oct', emissions: 220, target: 205 },
    { month: 'Nov', emissions: 210, target: 200 },
    { month: 'Dec', emissions: 237, target: 195 },
  ];

  const chartData = data && data.length > 0 ? data : mockData;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis 
          dataKey="month" 
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6B7280' }}
        />
        <YAxis 
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6B7280' }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #E5E7EB',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          }}
          labelStyle={{ color: '#374151', fontWeight: 'medium' }}
        />
        <Line
          type="monotone"
          dataKey="emissions"
          stroke="hsl(213, 100%, 40%)"
          strokeWidth={3}
          dot={{ fill: 'hsl(213, 100%, 40%)', strokeWidth: 2, r: 4 }}
          activeDot={{ r: 6, fill: 'hsl(213, 100%, 40%)' }}
          name="CO₂e Emissions (tons)"
        />
        <Line
          type="monotone"
          dataKey="target"
          stroke="#E5E7EB"
          strokeWidth={2}
          strokeDasharray="5 5"
          dot={false}
          name="Target (tons)"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
