import { Bell, User, Settings, Shield } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function DashboardHeader() {
  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="text-foreground hover:bg-muted" />
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-semibold text-foreground">
            AI Railway Traffic Control System
          </h1>
          <Badge variant="outline" className="bg-operational/10 text-operational border-operational/30">
            v2.1
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* System Health */}
        <div className="flex items-center gap-2 px-3 py-1 bg-operational/10 rounded-lg">
          <div className="w-2 h-2 bg-operational rounded-full animate-pulse-status"></div>
          <span className="text-sm font-medium text-operational">System Healthy</span>
        </div>

        {/* Active Alerts */}
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-4 w-4" />
          <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-warning text-warning-foreground text-xs">
            3
          </Badge>
        </Button>

        {/* User Info */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">Control Officer</p>
            <p className="text-xs text-muted-foreground">Alex Johnson</p>
          </div>
          <div className="flex items-center gap-1">
            <Shield className="h-4 w-4 text-primary" />
            <Button variant="ghost" size="sm">
              <User className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}