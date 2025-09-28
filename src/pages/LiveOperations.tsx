import { useState, useEffect } from "react";
import { Train, MapPin, Clock, AlertTriangle, CloudRain, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import VijayawadaRailwayMap from "@/components/railway/VijayawadaRailwayMap";

// Indian railway trains data with authentic details
const mockTrains = [
  {
    id: "12759",
    operator: "SCR",
    type: "Charminar Express",
    service: "Hyderabad to Chennai",
    priority: "High",
    currentLocation: "Vijayawada Junction",
    nextStop: "Ongole",
    destination: "Chennai Central",
    expectedArrival: "14:35",
    expectedDeparture: "14:40",
    delay: 0,
    status: "On Time",
    platform: "Platform 3",
    coaches: 24,
    capacity: 1800,
    passenger_load: 87,
    speed: "110 km/h",
    x: 25,
    y: 40,
  },
  {
    id: "12861",
    operator: "SCR",
    type: "Howrah Mail",
    service: "Vijayawada to Howrah",
    priority: "High",
    currentLocation: "Rajahmundry",
    nextStop: "Samalkot",
    destination: "Howrah Junction",
    expectedArrival: "15:12",
    expectedDeparture: "15:15",
    delay: 8,
    status: "Delayed",
    platform: "Platform 5",
    coaches: 22,
    capacity: 1650,
    passenger_load: 92,
    speed: "100 km/h",
    x: 45,
    y: 60,
  },
  {
    id: "17643",
    operator: "SCR", 
    type: "Circar Express",
    service: "Vijayawada to Tirupati",
    priority: "Medium",
    currentLocation: "Guntur Junction",
    nextStop: "Tenali",
    destination: "Tirupati",
    expectedArrival: "16:20",
    expectedDeparture: "16:22",
    delay: 0,
    status: "On Time",
    platform: "Platform 2",
    coaches: 20,
    capacity: 1500,
    passenger_load: 65,
    speed: "85 km/h",
    x: 60,
    y: 75,
  },
  {
    id: "12705",
    operator: "SCR",
    type: "Falaknuma Express",
    service: "Secunderabad to Howrah",
    priority: "High",
    currentLocation: "Warangal",
    nextStop: "Khammam",
    destination: "Howrah Junction",
    expectedArrival: "17:45",
    expectedDeparture: "17:47",
    delay: 3,
    status: "Minor Delay",
    platform: "Platform 1",
    coaches: 23,
    capacity: 1725,
    passenger_load: 78,
    speed: "105 km/h",
    x: 80,
    y: 85,
  },
  {
    id: "18464",
    operator: "SCR",
    type: "Prasanthi Express",
    service: "Bangalore to Vijayawada",
    priority: "Medium",
    currentLocation: "Kurnool",
    nextStop: "Nandyal",
    destination: "Vijayawada Junction",
    expectedArrival: "14:28",
    expectedDeparture: "14:30",
    delay: 0,
    status: "On Time",
    platform: "Platform 4",
    coaches: 18,
    capacity: 1350,
    passenger_load: 85,
    speed: "95 km/h",
    x: 35,
    y: 55,
  },
  {
    id: "12296",
    operator: "ECoR",
    type: "Sangha Mitra Express",
    service: "Patna to Bangalore",
    priority: "High",
    currentLocation: "Visakhapatnam",
    nextStop: "Duvvada",
    destination: "Bangalore City",
    expectedArrival: "18:15",
    expectedDeparture: "18:17",
    delay: 12,
    status: "Delayed",
    platform: "Platform 7",
    coaches: 24,
    capacity: 1800,
    passenger_load: 95,
    speed: "120 km/h",
    x: 50,
    y: 20,
  },
];

const mockRecommendations = [
  {
    id: 1,
    type: "Platform Allocation",
    message: "Assign 12759 Charminar Express to Platform 3 for optimal passenger flow",
    priority: "Medium",
    action: "Proceed",
  },
  {
    id: 2,
    type: "Route Optimization", 
    message: "Reroute 12861 Howrah Mail via bypass line to reduce delay",
    priority: "High",
    action: "Hold",
  },
  {
    id: 3,
    type: "Schedule Adjustment",
    message: "Delay 17643 Circar Express departure by 5 minutes to avoid congestion",
    priority: "Low",
    action: "Reroute",
  },
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "High": return "bg-critical text-critical-foreground";
    case "Medium": return "bg-warning text-warning-foreground";
    case "Low": return "bg-operational text-operational-foreground";
    default: return "bg-neutral text-neutral-foreground";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "On Time": return "text-operational";
    case "Delayed": return "text-warning";
    case "Cancelled": return "text-critical";
    default: return "text-neutral";
  }
};

export default function LiveOperations() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Vijayawada Junction - Live Operations</h1>
          <p className="text-muted-foreground">
            Real-time train monitoring and AI recommendations for Indian Railways
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Current Time</p>
          <p className="text-lg font-mono text-foreground">
            {currentTime.toLocaleTimeString()}
          </p>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-operational/20 rounded-lg">
                <Train className="h-5 w-5 text-operational" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{mockTrains.length}</p>
                <p className="text-sm text-muted-foreground">Active Trains</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning/20 rounded-lg">
                <Clock className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{mockTrains.filter(t => t.status === "Delayed" || t.status === "Minor Delay").length}</p>
                <p className="text-sm text-muted-foreground">Delayed Trains</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 rounded-lg">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">12</p>
                <p className="text-sm text-muted-foreground">Active Platforms</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-operational/20 rounded-lg">
                <Zap className="h-5 w-5 text-operational" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">98.5%</p>
                <p className="text-sm text-muted-foreground">System Efficiency</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vijayawada Railway Map */}
        <div className="lg:col-span-2">
          <VijayawadaRailwayMap />
        </div>

        {/* Alerts & Weather */}
        <div className="space-y-4">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
                System Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-warning/10 border border-warning/30 rounded-lg">
                <p className="text-sm font-medium text-warning">Track Maintenance</p>
                <p className="text-xs text-muted-foreground">Krishna-Guntur Section - 15:30-16:00</p>
              </div>
              <div className="p-3 bg-primary/10 border border-primary/30 rounded-lg">
                <p className="text-sm font-medium text-primary">Platform Change</p>
                <p className="text-xs text-muted-foreground">12759 Charminar Express moved to Platform 5</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CloudRain className="h-5 w-5 text-primary" />
                Weather Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Temperature</span>
                  <span className="text-sm font-medium">32°C</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Conditions</span>
                  <span className="text-sm font-medium">Clear Sky</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Visibility</span>
                  <span className="text-sm font-medium">10km</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Wind Speed</span>
                  <span className="text-sm font-medium">8 km/h</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Live Schedule & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Schedule */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Live Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockTrains.map((train) => (
                <div key={train.id} className="p-3 bg-control-panel rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Badge className={getPriorityColor(train.priority)}>
                        {train.id}
                      </Badge>
                      <span className="text-sm font-medium">{train.type}</span>
                    </div>
                    <span className={`text-sm font-medium ${getStatusColor(train.status)}`}>
                      {train.status}
                    </span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Operator:</span>
                      <span className="font-medium">{train.operator}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Service:</span>
                      <span className="font-medium text-right">{train.service}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div>
                        <p className="text-muted-foreground">Current</p>
                        <p className="font-medium">{train.currentLocation}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Next Stop</p>
                        <p className="font-medium">{train.nextStop}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Arrival</p>
                        <p className="font-medium">{train.expectedArrival}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Platform</p>
                        <p className="font-medium">{train.platform}</p>
                      </div>
                      {train.coaches && (
                        <div>
                          <p className="text-muted-foreground">Coaches</p>
                          <p className="font-medium">{train.coaches}</p>
                        </div>
                      )}
                      {train.passenger_load && (
                        <div>
                          <p className="text-muted-foreground">Load</p>
                          <p className="font-medium">{train.passenger_load}%</p>
                        </div>
                      )}
                    </div>
                  </div>
                  {train.delay > 0 && (
                    <div className="mt-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-warning">Delay:</span>
                        <span className="text-xs font-medium text-warning">{train.delay} min</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Recommendations */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              AI Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockRecommendations.map((rec) => (
                <div key={rec.id} className="p-3 bg-status-panel rounded-lg border border-border">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <Badge variant="outline" className="mb-1 text-xs">
                        {rec.type}
                      </Badge>
                      <p className="text-sm font-medium">{rec.message}</p>
                    </div>
                    <Badge className={getPriorityColor(rec.priority)}>
                      {rec.priority}
                    </Badge>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="default" className="text-xs">
                      Accept
                    </Button>
                    <Button size="sm" variant="outline" className="text-xs">
                      Override
                    </Button>
                    <Button size="sm" variant="ghost" className="text-xs">
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}