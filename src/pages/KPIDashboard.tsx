import { BarChart3, TrendingUp, Clock, Users, AlertTriangle, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const kpiMetrics = [
  {
    title: "Punctuality Rate",
    value: "94.7%",
    target: "95%",
    progress: 94.7,
    trend: "+2.3%",
    status: "warning",
    icon: Clock,
  },
  {
    title: "Average Delay",
    value: "3.2 min",
    target: "< 3 min",
    progress: 76,
    trend: "-1.8 min",
    status: "operational",
    icon: TrendingUp,
  },
  {
    title: "Throughput",
    value: "1,247",
    target: "1,200",
    progress: 103.9,
    trend: "+8.4%",
    status: "operational",
    icon: BarChart3,
  },
  {
    title: "Platform Utilization",
    value: "87.3%",
    target: "85%",
    progress: 87.3,
    trend: "+4.1%",
    status: "operational",
    icon: Users,
  },
];

const sectionPerformance = [
  { name: "Vijayawada-Secunderabad", punctuality: 96, utilization: 94, issues: 2 },
  { name: "Vijayawada-Chennai", punctuality: 92, utilization: 87, issues: 5 },
  { name: "Vijayawada-Howrah", punctuality: 89, utilization: 79, issues: 8 },
  { name: "Vijayawada-Guntur", punctuality: 87, utilization: 73, issues: 12 },
];

const problemAreas = [
  { issue: "Signal delays at Krishna Canal Junction", frequency: 23, impact: "High", trend: "Increasing" },
  { issue: "Platform congestion during Peak Hours", frequency: 18, impact: "Medium", trend: "Stable" },
  { issue: "Monsoon-related slowdowns", frequency: 15, impact: "Medium", trend: "Seasonal" },
  { issue: "Rolling stock maintenance at Kazipet", frequency: 9, impact: "High", trend: "Decreasing" },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "operational": return "text-operational";
    case "warning": return "text-warning";
    case "critical": return "text-critical";
    default: return "text-neutral";
  }
};

const getImpactColor = (impact: string) => {
  switch (impact) {
    case "High": return "bg-critical text-critical-foreground";
    case "Medium": return "bg-warning text-warning-foreground";
    case "Low": return "bg-operational text-operational-foreground";
    default: return "bg-neutral text-neutral-foreground";
  }
};

export default function KPIDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Vijayawada Junction - KPI Dashboard</h1>
          <p className="text-muted-foreground">
            Key performance indicators and system metrics for Indian Railways
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-operational/10 text-operational border-operational/30">
            Real-time
          </Badge>
          <Badge variant="outline" className="text-muted-foreground">
            Last updated: {new Date().toLocaleTimeString()}
          </Badge>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiMetrics.map((metric, index) => (
          <Card key={index} className="bg-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <metric.icon className="h-5 w-5 text-primary" />
                </div>
                <Badge 
                  variant="outline" 
                  className={getStatusColor(metric.status)}
                >
                  {metric.trend}
                </Badge>
              </div>
              <div className="space-y-2">
                <div>
                  <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                  <p className="text-sm text-muted-foreground">{metric.title}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Target: {metric.target}</span>
                    <span className="text-foreground">{Math.round(metric.progress)}%</span>
                  </div>
                  <Progress value={metric.progress} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance by Section */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Performance by Section
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sectionPerformance.map((section, index) => (
                <div key={index} className="p-3 bg-control-panel rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-foreground">{section.name}</h4>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-warning" />
                      <span className="text-sm text-warning">{section.issues} issues</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Punctuality</span>
                        <span className="text-foreground font-medium">{section.punctuality}%</span>
                      </div>
                      <Progress value={section.punctuality} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Utilization</span>
                        <span className="text-foreground font-medium">{section.utilization}%</span>
                      </div>
                      <Progress value={section.utilization} className="h-2" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Health Overview */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              System Health Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-operational/10 rounded-lg border border-operational/30">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-operational">98.7%</div>
                    <div className="text-sm text-muted-foreground">System Uptime</div>
                  </div>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg border border-primary/30">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">2.3s</div>
                    <div className="text-sm text-muted-foreground">Response Time</div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">AI Processing Load</span>
                  <span className="text-sm text-foreground font-medium">67%</span>
                </div>
                <Progress value={67} className="h-2" />
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Network Capacity</span>
                  <span className="text-sm text-foreground font-medium">84%</span>
                </div>
                <Progress value={84} className="h-2" />
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Data Processing</span>
                  <span className="text-sm text-foreground font-medium">91%</span>
                </div>
                <Progress value={91} className="h-2" />
              </div>

              <div className="pt-4 border-t border-border">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <div className="text-lg font-bold text-operational">47</div>
                    <div className="text-xs text-muted-foreground">Active Sensors</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-primary">12</div>
                    <div className="text-xs text-muted-foreground">Control Points</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-warning">3</div>
                    <div className="text-xs text-muted-foreground">Maintenance</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Problem Areas Analysis */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning" />
            Problem Areas Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {problemAreas.map((problem, index) => (
              <div key={index} className="p-4 bg-status-panel rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium text-foreground">{problem.issue}</h4>
                      <Badge className={getImpactColor(problem.impact)}>
                        {problem.impact} Impact
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Frequency: {problem.frequency} occurrences</span>
                      <span>Trend: {problem.trend}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="w-16 h-16 relative">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          stroke="hsl(var(--border))"
                          strokeWidth="4"
                          fill="transparent"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          stroke={problem.impact === "High" ? "hsl(var(--critical))" : 
                                  problem.impact === "Medium" ? "hsl(var(--warning))" : 
                                  "hsl(var(--operational))"}
                          strokeWidth="4"
                          fill="transparent"
                          strokeDasharray={`${(problem.frequency / 25) * 175.93} 175.93`}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs font-bold">{problem.frequency}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Daily Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Today</span>
                <span className="text-sm font-medium text-operational">+5.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Yesterday</span>
                <span className="text-sm font-medium text-foreground">+3.8%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">7-day avg</span>
                <span className="text-sm font-medium text-foreground">+4.1%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Efficiency Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Energy Efficiency</span>
                <span className="text-sm font-medium text-operational">92.3%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Resource Utilization</span>
                <span className="text-sm font-medium text-primary">87.6%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Cost per Journey</span>
                <span className="text-sm font-medium text-operational">₹245</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Passenger Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Satisfaction Score</span>
                <span className="text-sm font-medium text-operational">4.2/5</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Capacity Utilization</span>
                <span className="text-sm font-medium text-primary">73.8%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Complaints</span>
                <span className="text-sm font-medium text-warning">12 today</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}