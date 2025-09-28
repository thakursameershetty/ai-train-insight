import { NavLink, useLocation } from "react-router-dom";
import { 
  Activity, 
  TrendingUp, 
  FileText, 
  BarChart3,
  Train,
  Zap
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "Live Operations",
    url: "/",
    icon: Activity,
    description: "Real-time train monitoring",
  },
  {
    title: "Efficiency & Growth",
    url: "/efficiency",
    icon: TrendingUp,
    description: "Performance analytics",
  },
  {
    title: "Audit Logs",
    url: "/audit",
    icon: FileText,
    description: "System action tracking",
  },
  {
    title: "KPI Dashboard",
    url: "/kpi",
    icon: BarChart3,
    description: "Key performance indicators",
  },
];

export function DashboardSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const collapsed = state === "collapsed";

  return (
    <Sidebar className={collapsed ? "w-16" : "w-64"} collapsible="icon">
      <SidebarContent className="bg-sidebar border-r border-sidebar-border">
        {/* Header */}
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Train className="h-6 w-6 text-primary" />
            </div>
            {!collapsed && (
              <div>
                <h2 className="text-lg font-semibold text-sidebar-foreground">
                  Railway Control
                </h2>
                <p className="text-xs text-sidebar-foreground/60">AI Traffic System</p>
              </div>
            )}
          </div>
        </div>

        {/* System Status */}
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-operational rounded-full animate-pulse-status"></div>
            {!collapsed && (
              <div>
                <p className="text-xs font-medium text-sidebar-foreground">System Status</p>
                <p className="text-xs text-operational">Operational</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/60 font-medium">
            {!collapsed ? "Navigation" : ""}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild className="h-12">
                      <NavLink 
                        to={item.url} 
                        end 
                        className={
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-sidebar-accent text-sidebar-foreground hover:text-primary"
                        }
                      >
                        <item.icon className="h-5 w-5 flex-shrink-0" />
                        {!collapsed && (
                          <div className="flex flex-col">
                            <span className="font-medium">{item.title}</span>
                            <span className="text-xs opacity-60">{item.description}</span>
                          </div>
                        )}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* AI Status */}
        <div className="mt-auto p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary animate-pulse-status" />
            {!collapsed && (
              <div>
                <p className="text-xs font-medium text-sidebar-foreground">AI Engine</p>
                <p className="text-xs text-primary">Active</p>
              </div>
            )}
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}