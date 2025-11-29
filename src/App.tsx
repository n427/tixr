import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WalkthroughProvider } from "@/contexts/WalkthroughContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { ClientLayout } from "./components/ClientLayout";
import { InternalLayout } from "./components/InternalLayout";
import ClientDashboard from "./pages/client/Dashboard";
import Onboarding from "./pages/client/Onboarding";
import Documents from "./pages/client/Documents";
import ClientAnalytics from "./pages/client/Analytics";
import EventDetails from "./pages/client/EventDetails";
import InternalDashboard from "./pages/internal/Dashboard";
import Clients from "./pages/internal/Clients";
import InternalAnalytics from "./pages/internal/InternalAnalytics";
import Settings from "./pages/internal/Settings";
import ProgressTracking from "./pages/internal/ProgressTracking";
import EmailNotifications from "./pages/internal/EmailNotifications";
import TaskCustomization from "./pages/internal/TaskCustomization";
import ErrorChecking from "./pages/internal/ErrorChecking";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <WalkthroughProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          
          <Route path="/client" element={<ClientLayout />}>
            <Route index element={<ClientDashboard />} />
            <Route path="onboarding" element={<Onboarding />} />
            <Route path="documents" element={<Documents />} />
            <Route path="analytics" element={<ClientAnalytics />} />
            <Route path="event-details" element={<EventDetails />} />
          </Route>

          <Route path="/internal" element={<InternalLayout />}>
            <Route index element={<InternalDashboard />} />
            <Route path="clients" element={<Clients />} />
            <Route path="analytics" element={<InternalAnalytics />} />
            <Route path="progress" element={<ProgressTracking />} />
            <Route path="notifications" element={<EmailNotifications />} />
            <Route path="tasks" element={<TaskCustomization />} />
            <Route path="errors" element={<ErrorChecking />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </WalkthroughProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
