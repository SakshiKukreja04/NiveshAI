import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import { FileText, Eye, Calendar, Building2 } from "lucide-react";

// Mock data for previous deals
const mockDeals = [
  {
    id: "techflow-ai",
    name: "TechFlow AI",
    dateAnalyzed: "2024-01-15",
    stage: "Series A",
    sector: "SaaS",
    decision: "proceed" as const,
    confidenceScore: 85,
  },
  {
    id: "healthtech-plus",
    name: "HealthTech Plus",
    dateAnalyzed: "2024-01-12",
    stage: "Seed",
    sector: "HealthTech",
    decision: "monitor" as const,
    confidenceScore: 62,
  },
  {
    id: "finova-payments",
    name: "Finova Payments",
    dateAnalyzed: "2024-01-10",
    stage: "Pre-seed",
    sector: "FinTech",
    decision: "reject" as const,
    confidenceScore: 38,
  },
  {
    id: "deeplearn-labs",
    name: "DeepLearn Labs",
    dateAnalyzed: "2024-01-08",
    stage: "Series A",
    sector: "DeepTech",
    decision: "proceed" as const,
    confidenceScore: 91,
  },
  {
    id: "greentech-energy",
    name: "GreenTech Energy",
    dateAnalyzed: "2024-01-05",
    stage: "Seed",
    sector: "CleanTech",
    decision: "monitor" as const,
    confidenceScore: 55,
  },
];

const decisionConfig = {
  proceed: { 
    bg: "bg-[#16A34A]", 
    text: "text-white", 
    label: "Proceed" 
  },
  monitor: { 
    bg: "bg-[#FACC15]", 
    text: "text-foreground", 
    label: "Monitor" 
  },
  reject: { 
    bg: "bg-[#DC2626]", 
    text: "text-white", 
    label: "Reject" 
  },
};

const MyDeals = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 container-narrow py-8">
        <div className="mb-8 animate-fade-up">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="h-8 w-8 text-accent" />
            <h1 className="text-2xl font-bold text-foreground">My Deal Reports</h1>
          </div>
          <p className="text-muted-foreground">
            View and manage all your previously analyzed startup reports.
          </p>
        </div>

        {/* Deals Table */}
        <div className="glass-card rounded-xl overflow-hidden animate-fade-up animation-delay-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary/50 border-b border-border">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold text-foreground">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      Startup Name
                    </div>
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      Date Analyzed
                    </div>
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-foreground">Stage</th>
                  <th className="text-left py-4 px-6 font-semibold text-foreground">Sector</th>
                  <th className="text-left py-4 px-6 font-semibold text-foreground">Decision</th>
                  <th className="text-left py-4 px-6 font-semibold text-foreground">Confidence</th>
                  <th className="text-right py-4 px-6 font-semibold text-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {mockDeals.map((deal, index) => {
                  const decision = decisionConfig[deal.decision];
                  return (
                    <tr 
                      key={deal.id} 
                      className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <span className="font-medium text-foreground">{deal.name}</span>
                      </td>
                      <td className="py-4 px-6 text-muted-foreground">
                        {new Date(deal.dateAnalyzed).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-2 py-1 rounded-md bg-secondary text-xs font-medium text-muted-foreground">
                          {deal.stage}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-2 py-1 rounded-md bg-secondary text-xs font-medium text-muted-foreground">
                          {deal.sector}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${decision.bg} ${decision.text}`}>
                          {decision.label}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <div className="relative h-8 w-8">
                            <svg className="h-8 w-8 -rotate-90" viewBox="0 0 36 36">
                              <path
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="hsl(var(--border))"
                                strokeWidth="3"
                              />
                              <path
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke={
                                  deal.confidenceScore >= 70 ? '#16A34A' :
                                  deal.confidenceScore >= 50 ? '#FACC15' : '#DC2626'
                                }
                                strokeWidth="3"
                                strokeDasharray={`${deal.confidenceScore}, 100`}
                                strokeLinecap="round"
                              />
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-foreground">
                              {deal.confidenceScore}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <Link to={`/dashboard/${deal.id}`}>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Report
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6 flex justify-center">
          <Link to="/upload">
            <Button variant="accent" size="lg">
              Evaluate New Startup
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default MyDeals;
