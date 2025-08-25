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
  // Enhanced mock data with glossy gradient colors
  const mockData = [
    { name: 'Servers & Cloud', emissions: 1247, percentage: 43.8, color: 'url(#blueGradient)' },
    { name: 'Buildings & Facilities', emissions: 892, percentage: 31.3, color: 'url(#redGradient)' },
    { name: 'Transportation', emissions: 485, percentage: 17.0, color: 'url(#orangeGradient)' },
    { name: 'Endpoints', emissions: 223, percentage: 7.8, color: 'url(#greenGradient)' },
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
    const radius = entry.outerRadius + 45;
    const x = entry.cx + radius * Math.cos(-entry.midAngle * RADIAN);
    const y = entry.cy + radius * Math.sin(-entry.midAngle * RADIAN);
    
    // Add extra padding for left-side labels to prevent cropping
    const adjustedX = x < entry.cx && x < 50 ? Math.max(x, 10) : x;
    
    return (
      <text 
        x={adjustedX} 
        y={y} 
        fill="#374151" 
        textAnchor={adjustedX > entry.cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize="14"
        fontWeight="600"
      >
        {`${entry.name} ${entry.percentage}%`}
      </text>
    );
  };

  const renderCustomLabelLine = (entry: any) => {
    const RADIAN = Math.PI / 180;
    const innerRadius = entry.outerRadius + 5;
    const outerRadius = entry.outerRadius + 40;
    
    const innerX = entry.cx + innerRadius * Math.cos(-entry.midAngle * RADIAN);
    const innerY = entry.cy + innerRadius * Math.sin(-entry.midAngle * RADIAN);
    const outerX = entry.cx + outerRadius * Math.cos(-entry.midAngle * RADIAN);
    const outerY = entry.cy + outerRadius * Math.sin(-entry.midAngle * RADIAN);
    
    // Adjust line endpoint for left-side labels to prevent cropping
    const adjustedOuterX = outerX < entry.cx && outerX < 50 ? Math.max(outerX, 10) : outerX;
    
    // Calculate arrow head points
    const arrowLength = 8;
    const arrowAngle = 25 * RADIAN; // 25 degrees
    const lineAngle = -entry.midAngle * RADIAN;
    
    // Arrow head points
    const arrowX1 = outerX - arrowLength * Math.cos(lineAngle - arrowAngle);
    const arrowY1 = outerY - arrowLength * Math.sin(lineAngle - arrowAngle);
    const arrowX2 = outerX - arrowLength * Math.cos(lineAngle + arrowAngle);
    const arrowY2 = outerY - arrowLength * Math.sin(lineAngle + arrowAngle);
    
    return (
      <g>
        <line
          x1={innerX}
          y1={innerY}
          x2={adjustedOuterX}
          y2={outerY}
          stroke="#6b7280"
          strokeWidth="2"
          strokeOpacity={0.8}
        />
        {/* Triangular arrow head */}
        <polygon
          points={`${adjustedOuterX},${outerY} ${arrowX1},${arrowY1} ${arrowX2},${arrowY2}`}
          fill="#6b7280"
          opacity={0.8}
        />
      </g>
    );
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <defs>
          {/* Blue gradient */}
          <linearGradient id="blueGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity={1}/>
            <stop offset="50%" stopColor="#3b82f6" stopOpacity={1}/>
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity={1}/>
          </linearGradient>
          {/* Red gradient */}
          <linearGradient id="redGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f87171" stopOpacity={1}/>
            <stop offset="50%" stopColor="#ef4444" stopOpacity={1}/>
            <stop offset="100%" stopColor="#dc2626" stopOpacity={1}/>
          </linearGradient>
          {/* Orange gradient */}
          <linearGradient id="orangeGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity={1}/>
            <stop offset="50%" stopColor="#f59e0b" stopOpacity={1}/>
            <stop offset="100%" stopColor="#d97706" stopOpacity={1}/>
          </linearGradient>
          {/* Green gradient */}
          <linearGradient id="greenGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity={1}/>
            <stop offset="50%" stopColor="#10b981" stopOpacity={1}/>
            <stop offset="100%" stopColor="#059669" stopOpacity={1}/>
          </linearGradient>
          {/* Drop shadow filter */}
          <filter id="dropshadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
            <feOffset dx="2" dy="4" result="offset"/>
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.3"/>
            </feComponentTransfer>
            <feMerge> 
              <feMergeNode/>
              <feMergeNode in="SourceGraphic"/> 
            </feMerge>
          </filter>
        </defs>
        <Pie
          data={chartData}
          cx="55%"
          cy="50%"
          labelLine={renderCustomLabelLine}
          label={renderCustomLabel}
          outerRadius={75}
          paddingAngle={2}
          dataKey="percentage"
          strokeWidth={3}
          stroke="#ffffff"
          filter="url(#dropshadow)"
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
