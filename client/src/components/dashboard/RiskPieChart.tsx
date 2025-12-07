import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface RiskPieChartProps {
  data: {
    financial: number;
    execution: number;
    market: number;
    tech: number;
    competitive: number;
  };
}

const RiskPieChart = ({ data }: RiskPieChartProps) => {
  // Transform risk scores into pie chart data
  // Lower risk = more green (better), higher risk = more red (worse)
  const chartData = [
    { 
      name: "Team", 
      value: 100 - data.execution, // Invert to show strength
      risk: data.execution,
      color: data.execution > 50 ? "#DC2626" : data.execution > 30 ? "#FACC15" : "#16A34A"
    },
    { 
      name: "Market", 
      value: 100 - data.market,
      risk: data.market,
      color: data.market > 50 ? "#DC2626" : data.market > 30 ? "#FACC15" : "#16A34A"
    },
    { 
      name: "Product", 
      value: 100 - data.tech,
      risk: data.tech,
      color: data.tech > 50 ? "#DC2626" : data.tech > 30 ? "#FACC15" : "#16A34A"
    },
    { 
      name: "Traction", 
      value: 100 - data.competitive,
      risk: data.competitive,
      color: data.competitive > 50 ? "#DC2626" : data.competitive > 30 ? "#FACC15" : "#16A34A"
    },
    { 
      name: "Financials", 
      value: 100 - data.financial,
      risk: data.financial,
      color: data.financial > 50 ? "#DC2626" : data.financial > 30 ? "#FACC15" : "#16A34A"
    },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-card border border-border rounded-lg shadow-lg p-3">
          <p className="font-semibold text-foreground text-sm">{item.name}</p>
          <p className="text-muted-foreground text-xs">
            Risk Level: <span className="font-medium">{item.risk}%</span>
          </p>
          <p className="text-muted-foreground text-xs">
            Status: <span className="font-medium" style={{ color: item.color }}>
              {item.risk > 50 ? "High Risk" : item.risk > 30 ? "Moderate" : "Low Risk"}
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2">
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-1.5">
            <div 
              className="h-2.5 w-2.5 rounded-full" 
              style={{ backgroundColor: entry.payload.color }}
            />
            <span className="text-xs text-muted-foreground">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="45%"
            innerRadius={45}
            outerRadius={70}
            paddingAngle={2}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.color}
                stroke="hsl(var(--card))"
                strokeWidth={2}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={renderLegend} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RiskPieChart;
