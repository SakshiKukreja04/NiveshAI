import { ReactNode } from "react";

interface DashboardCardProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  healthStatus?: "good" | "warning" | "risk";
}

const DashboardCard = ({ title, icon, children, healthStatus }: DashboardCardProps) => {
  const borderColors = {
    good: "border-l-[#16A34A]",
    warning: "border-l-[#FACC15]",
    risk: "border-l-[#DC2626]",
  };

  return (
    <div 
      className={`glass-card p-6 rounded-xl animate-fade-up ${
        healthStatus ? `border-l-4 ${borderColors[healthStatus]}` : ""
      }`}
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="text-accent">{icon}</span>
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      </div>
      {children}
    </div>
  );
};

export default DashboardCard;
