import { TrendingUp, Clock, Gauge, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const mockMetrics = [
  { title: "Section Throughput", current: 85, previous: 78, unit: "trains/hour" },
  { title: "Average Speed", current: 92, previous: 89, unit: "km/h" },
  { title: "Platform Utilization", current: 73, previous: 70, unit: "%" },
  { title: "Track Efficiency", current: 88, previous: 82, unit: "%" },
];

const sectionData = [
  { name: "Vijayawada-Secunderabad", throughput: 95, efficiency: 92, trend: "up" },
  { name: "Vijayawada-Chennai", throughput: 82, efficiency: 85, trend: "up" },
  { name: "Vijayawada-Howrah", throughput: 78, efficiency: 88, trend: "down" },
  { name: "Vijayawada-Guntur", throughput: 71, efficiency: 79, trend: "stable" },
];

export default function EfficiencyGrowth() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Efficiency & Growth</h1>
          <p className="text-muted-foreground">
            Performance analytics and optimization insights
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          <Button variant="outline" size="sm">
            Export Data
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {mockMetrics.map((metric, index) => (
          <Card key={index} className="bg-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <TrendingUp className="h-4 w-4 text-primary" />
                </div>
                <Badge 
                  variant="outline" 
                  className={metric.current > metric.previous ? "text-operational" : "text-warning"}
                >
                  {metric.current > metric.previous ? "↗" : "↘"} 
                  {Math.abs(metric.current - metric.previous)}%
                </Badge>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {metric.current}
                  <span className="text-sm text-muted-foreground ml-1">{metric.unit}</span>
                </p>
                <p className="text-sm text-muted-foreground">{metric.title}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Previous: {metric.previous} {metric.unit}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Throughput Chart */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gauge className="h-5 w-5 text-primary" />
              Section Throughput Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sectionData.map((section, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{section.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        {section.throughput} trains/hour
                      </span>
                      <Badge 
                        variant="outline"
                        className={
                          section.trend === "up" ? "text-operational" :
                          section.trend === "down" ? "text-warning" :
                          "text-neutral"
                        }
                      >
                        {section.trend === "up" ? "↗" : section.trend === "down" ? "↘" : "→"}
                      </Badge>
                    </div>
                  </div>
                  <Progress value={section.throughput} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Efficiency Trends */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Efficiency Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-control-panel rounded-lg flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="relative w-32 h-32 mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="hsl(var(--border))"
                      strokeWidth="8"
                      fill="transparent"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="hsl(var(--primary))"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={`${88 * 3.51} 351.86`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-foreground">88%</div>
                      <div className="text-xs text-muted-foreground">Efficiency</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">On-time Performance</span>
                    <span className="text-operational font-medium">94%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Resource Utilization</span>
                    <span className="text-primary font-medium">87%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Energy Efficiency</span>
                    <span className="text-operational font-medium">83%</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Comparison */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle>Historical vs Current Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-foreground">Daily Metrics</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Trains Processed</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">1,247</div>
                    <div className="text-xs text-operational">+8% vs yesterday</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Average Delay</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">3.2 min</div>
                    <div className="text-xs text-operational">-12% vs yesterday</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Cancellations</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">2</div>
                    <div className="text-xs text-operational">-60% vs yesterday</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-foreground">Weekly Trends</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Peak Hour Efficiency</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">89%</div>
                    <div className="text-xs text-operational">+5% vs last week</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Off-Peak Efficiency</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">92%</div>
                    <div className="text-xs text-operational">+3% vs last week</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Energy Consumption</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">847 kWh</div>
                    <div className="text-xs text-operational">-7% vs last week</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-foreground">Monthly Overview</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Customer Satisfaction</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">4.2/5</div>
                    <div className="text-xs text-operational">+0.3 vs last month</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Revenue per Train</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">₹1,247</div>
                    <div className="text-xs text-operational">+12% vs last month</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Maintenance Costs</span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">₹89k</div>
                    <div className="text-xs text-operational">-5% vs last month</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}