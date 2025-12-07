interface DecisionBadgeProps {
  decision: "proceed" | "monitor" | "reject";
  confidenceScore: number;
}

const DecisionBadge = ({ decision, confidenceScore }: DecisionBadgeProps) => {
  const decisionConfig = {
    proceed: { 
      bg: "bg-[#16A34A]", 
      text: "text-white", 
      label: "Proceed",
      icon: "🟢"
    },
    monitor: { 
      bg: "bg-[#FACC15]", 
      text: "text-foreground", 
      label: "Monitor",
      icon: "🟡"
    },
    reject: { 
      bg: "bg-[#DC2626]", 
      text: "text-white", 
      label: "Reject",
      icon: "🔴"
    },
  };

  const config = decisionConfig[decision];

  const getConfidenceColor = (score: number) => {
    if (score >= 70) return "#16A34A";
    if (score >= 50) return "#FACC15";
    return "#DC2626";
  };

  const confidenceColor = getConfidenceColor(confidenceScore);

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 rounded-xl bg-card border border-border shadow-soft">
      {/* Decision Pill */}
      <div 
        className={`px-6 py-3 rounded-full font-bold text-lg ${config.bg} ${config.text} shadow-md`}
      >
        {config.icon} {config.label}
      </div>

      {/* Confidence Score - Large Circular */}
      <div className="flex items-center gap-4">
        <div className="relative h-20 w-20">
          <svg className="h-20 w-20 -rotate-90" viewBox="0 0 36 36">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="hsl(var(--border))"
              strokeWidth="2.5"
            />
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke={confidenceColor}
              strokeWidth="2.5"
              strokeDasharray={`${confidenceScore}, 100`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-foreground">{confidenceScore}%</span>
          </div>
        </div>
        <div className="text-left">
          <p className="font-semibold text-foreground">Confidence</p>
          <p className="text-sm text-muted-foreground">Score</p>
        </div>
      </div>
    </div>
  );
};

export default DecisionBadge;
