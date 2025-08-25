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
  // Mock data for demonstration
  const mockData = [
    { name: 'Servers & Cloud', emissions: 1247, percentage: 43.8, color: 'hsl(213, 100%, 40%)' },
    { name: 'Buildings & Facilities', emissions: 892, percentage: 31.3, color: 'hsl(0, 84%, 60%)' },
    { name: 'Transportation', emissions: 485, percentage: 17.0, color: 'hsl(45, 100%, 56%)' },
    { name: 'Endpoints', emissions: 223, percentage: 7.8, color: 'hsl(147, 78%, 42%)' },
  ];

  const chartData = data && data.length > 0 ? data : mockData;

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900">{data.name}</p>
          <p className="text-sm text-gray-600">
            {data.emissions.toLocaleString()} tCO₂e ({data.percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }: any) => {
    return (
      <div className="flex flex-wrap justify-center mt-4 gap-4">
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center">
            <div 
              className="w-3 h-3 rounded-full mr-2"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-gray-600">{entry.value}</span>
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
          cy="45%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={2}
          dataKey="percentage"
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
