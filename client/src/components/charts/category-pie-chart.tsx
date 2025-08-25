import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LabelList } from 'recharts';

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

  const renderCustomLabel = (entry: any) => {
    const RADIAN = Math.PI / 180;
    const radius = entry.outerRadius + 30;
    const x = entry.cx + radius * Math.cos(-entry.midAngle * RADIAN);
    const y = entry.cy + radius * Math.sin(-entry.midAngle * RADIAN);
    
    return (
      <text 
        x={x} 
        y={y} 
        fill="#374151" 
        textAnchor={x > entry.cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize="14"
        fontWeight="500"
      >
        {`${entry.name} ${entry.percentage}%`}
      </text>
    );
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={renderCustomLabel}
          outerRadius={80}
          paddingAngle={2}
          dataKey="percentage"
          strokeWidth={2}
          stroke="#ffffff"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  );
}
