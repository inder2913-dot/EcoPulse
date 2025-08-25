import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface CategoryData {
  name: string;
  emissions: number;
  percentage: number;
  color: string;
}

interface CategoryPieChartProps {
  data?: CategoryData[];
}

export default function CategoryPieChart({ data }: CategoryPieChartProps) {
  // Enhanced mock data with better colors
  const mockData = [
    { name: 'Servers & Cloud', emissions: 1247, percentage: 43.8, color: '#3b82f6' },
    { name: 'Buildings & Facilities', emissions: 892, percentage: 31.3, color: '#ef4444' },
    { name: 'Transportation', emissions: 485, percentage: 17.0, color: '#f59e0b' },
    { name: 'Endpoints', emissions: 223, percentage: 7.8, color: '#10b981' },
  ];

  const chartData = data && data.length > 0 ? data : mockData;

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-xl shadow-xl backdrop-blur-sm">
          <div className="flex items-center mb-2">
            <div 
              className="w-3 h-3 rounded-full mr-2"
              style={{ backgroundColor: data.color }}
            />
            <p className="font-bold text-gray-900">{data.name}</p>
          </div>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">{data.emissions.toLocaleString()}</span> tCO₂e
          </p>
          <p className="text-xs text-blue-600 font-medium">
            {data.percentage}% of total emissions
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }: any) => {
    return (
      <div className="grid grid-cols-2 gap-3 mt-6 px-4">
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center">
            <div 
              className="w-4 h-4 rounded-full mr-3 shadow-sm"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm font-medium text-gray-700">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="40%"
          innerRadius={50}
          outerRadius={90}
          paddingAngle={3}
          dataKey="percentage"
          strokeWidth={2}
          stroke="#ffffff"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend content={<CustomLegend />} />
      </PieChart>
    </ResponsiveContainer>
  );
}
