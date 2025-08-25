import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface TransportationChartData {
  type: string;
  miles: number;
  co2e: number;
}

interface TransportationChartProps {
  data?: TransportationChartData[];
}

export default function TransportationChart({ data }: TransportationChartProps) {
  // Mock data for demonstration
  const mockData = [
    { type: 'Personal Vehicle', miles: 285420, co2e: 117267 },
    { type: 'Public Transport', miles: 45280, co2e: 4030 },
    { type: 'Business Flights', miles: 154590, co2e: 39420 },
    { type: 'Taxi/Rideshare', miles: 12350, co2e: 5076 },
  ];

  const chartData = data && data.length > 0 ? data : mockData;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 mb-2">{label}</p>
          <p className="text-sm text-gray-600">
            Miles: {data.miles.toLocaleString()}
          </p>
          <p className="text-sm text-gray-600">
            CO₂e: {data.co2e.toLocaleString()} kg
          </p>
        </div>
      );
    }
    return null;
  };

  const getBarColor = (index: number) => {
    const colors = [
      'hsl(0, 84%, 60%)',     // red for personal vehicle
      'hsl(147, 78%, 42%)',   // green for public transport  
      'hsl(45, 100%, 56%)',   // yellow for flights
      'hsl(213, 100%, 40%)',  // blue for taxi/rideshare
    ];
    return colors[index % colors.length];
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis 
          dataKey="type"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6B7280' }}
          angle={-45}
          textAnchor="end"
          height={80}
        />
        <YAxis 
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6B7280' }}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar 
          dataKey="miles" 
          radius={[4, 4, 0, 0]}
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={getBarColor(index)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
