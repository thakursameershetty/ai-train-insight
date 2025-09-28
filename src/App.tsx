import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "./components/dashboard/DashboardLayout";
import LiveOperations from "./pages/LiveOperations";
import EfficiencyGrowth from "./pages/EfficiencyGrowth";
import AuditLogs from "./pages/AuditLogs";
import KPIDashboard from "./pages/KPIDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <DashboardLayout>
          <Routes>
            <Route path="/" element={<LiveOperations />} />
            <Route path="/efficiency" element={<EfficiencyGrowth />} />
            <Route path="/audit" element={<AuditLogs />} />
            <Route path="/kpi" element={<KPIDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </DashboardLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
