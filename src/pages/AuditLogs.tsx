import { useState } from "react";
import { FileText, Search, Download, Filter, Clock, User, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const mockAuditLogs = [
  {
    id: 1,
    timestamp: "2024-01-15 14:32:15",
    trainId: "12759",
    inputSummary: "Platform congestion detected at Vijayawada Junction",
    aiRecommendation: "Redirect to Platform 7",
    controllerAction: "Accepted",
    actionBy: "R. Kumar",
    reason: null,
    outcome: "Successful redirection, reduced delay by 8 minutes",
    priority: "High",
    category: "Platform Management"
  },
  {
    id: 2,
    timestamp: "2024-01-15 14:28:42",
    trainId: "12861",
    inputSummary: "Signal failure on Krishna-Guntur section",
    aiRecommendation: "Reroute via Tenali bypass",
    controllerAction: "Overridden",
    actionBy: "S. Reddy",
    reason: "Tenali bypass under maintenance",
    outcome: "Manual reroute via single line, minor delay added",
    priority: "Critical",
    category: "Signal Management"
  },
  {
    id: 3,
    timestamp: "2024-01-15 14:25:18",
    trainId: "17643",
    inputSummary: "Weather alert: Heavy monsoon approaching Andhra Pradesh",
    aiRecommendation: "Reduce speed to 80 km/h",
    controllerAction: "Accepted",
    actionBy: "R. Kumar",
    reason: null,
    outcome: "Speed reduced, maintained safety standards",
    priority: "Medium",
    category: "Weather Management"
  },
  {
    id: 4,
    timestamp: "2024-01-15 14:22:05",
    trainId: "12705",
    inputSummary: "Passenger boarding delay at Warangal",
    aiRecommendation: "Extend platform time by 3 minutes",
    controllerAction: "Rejected",
    actionBy: "S. Reddy",
    reason: "Tight schedule, cannot afford delay",
    outcome: "Maintained schedule, passenger complaints logged",
    priority: "Low",
    category: "Schedule Management"
  },
  {
    id: 5,
    timestamp: "2024-01-15 14:18:33",
    trainId: "18464",
    inputSummary: "Express train priority request from Bangalore division",
    aiRecommendation: "Grant priority passage",
    controllerAction: "Accepted",
    actionBy: "R. Kumar",
    reason: null,
    outcome: "Priority granted, minimal impact on passenger services",
    priority: "Medium",
    category: "Priority Management"
  }
];

const getActionIcon = (action: string) => {
  switch (action) {
    case "Accepted": return <CheckCircle className="h-4 w-4 text-operational" />;
    case "Rejected": return <XCircle className="h-4 w-4 text-critical" />;
    case "Overridden": return <AlertCircle className="h-4 w-4 text-warning" />;
    default: return <Clock className="h-4 w-4 text-neutral" />;
  }
};

const getActionColor = (action: string) => {
  switch (action) {
    case "Accepted": return "text-operational bg-operational/10";
    case "Rejected": return "text-critical bg-critical/10";
    case "Overridden": return "text-warning bg-warning/10";
    default: return "text-neutral bg-neutral/10";
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "Critical": return "bg-critical text-critical-foreground";
    case "High": return "bg-warning text-warning-foreground";
    case "Medium": return "bg-primary text-primary-foreground";
    case "Low": return "bg-operational text-operational-foreground";
    default: return "bg-neutral text-neutral-foreground";
  }
};

export default function AuditLogs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterAction, setFilterAction] = useState("all");

  const filteredLogs = mockAuditLogs.filter(log => {
    const matchesSearch = log.trainId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.aiRecommendation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.actionBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || log.category === filterCategory;
    const matchesAction = filterAction === "all" || log.controllerAction === filterAction;
    
    return matchesSearch && matchesCategory && matchesAction;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Audit Logs</h1>
          <p className="text-muted-foreground">
            Comprehensive tracking of AI recommendations and controller actions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-operational/20 rounded-lg">
                <CheckCircle className="h-5 w-5 text-operational" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">127</p>
                <p className="text-sm text-muted-foreground">Accepted</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning/20 rounded-lg">
                <AlertCircle className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">23</p>
                <p className="text-sm text-muted-foreground">Overridden</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-critical/20 rounded-lg">
                <XCircle className="h-5 w-5 text-critical" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">8</p>
                <p className="text-sm text-muted-foreground">Rejected</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 rounded-lg">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">84.2%</p>
                <p className="text-sm text-muted-foreground">Acceptance Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by train ID, recommendation, or controller..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Platform Management">Platform Management</SelectItem>
                <SelectItem value="Signal Management">Signal Management</SelectItem>
                <SelectItem value="Weather Management">Weather Management</SelectItem>
                <SelectItem value="Schedule Management">Schedule Management</SelectItem>
                <SelectItem value="Priority Management">Priority Management</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterAction} onValueChange={setFilterAction}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by action" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="Accepted">Accepted</SelectItem>
                <SelectItem value="Overridden">Overridden</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Audit Log Table */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Detailed Audit Trail
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredLogs.map((log) => (
              <div key={log.id} className="p-4 bg-control-panel rounded-lg border border-border">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Badge className={getPriorityColor(log.priority)}>
                      {log.trainId}
                    </Badge>
                    <div className="flex items-center gap-2">
                      {getActionIcon(log.controllerAction)}
                      <span className={`text-sm font-medium px-2 py-1 rounded ${getActionColor(log.controllerAction)}`}>
                        {log.controllerAction}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-foreground font-mono">{log.timestamp}</p>
                    <p className="text-xs text-muted-foreground">by {log.actionBy}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Input Data Summary</p>
                    <p className="text-sm text-foreground">{log.inputSummary}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">AI Recommendation</p>
                    <p className="text-sm text-foreground">{log.aiRecommendation}</p>
                  </div>
                </div>

                {log.reason && (
                  <div className="mb-3">
                    <p className="text-xs text-muted-foreground mb-1">Override Reason</p>
                    <p className="text-sm text-warning bg-warning/10 p-2 rounded">{log.reason}</p>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Outcome</p>
                    <p className="text-sm text-foreground">{log.outcome}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {log.category}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
          
          {filteredLogs.length === 0 && (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium text-foreground">No audit logs found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your search criteria</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}