import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { I18nProvider } from "@/contexts/I18nContext";
import { UserProvider } from "@/contexts/UserContext";
import { RouteLayout } from "@/components/RouteLayout";
import Login from "./pages/Login";
import OfficerDashboard from "./pages/OfficerDashboard";
import ServiceCatalog from "./pages/ServiceCatalog";
import PhoneRequestForm from "./pages/PhoneRequestForm";
import RequestSubmitted from "./pages/RequestSubmitted";
import RequestStatus from "./pages/RequestStatus";
import CommanderDashboard from "./pages/CommanderDashboard";
import ApprovalsInbox from "./pages/ApprovalsInbox";
import ApprovalDetail from "./pages/ApprovalDetail";
import StatusApproved from "./pages/StatusApproved";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <I18nProvider>
    <UserProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <RouteLayout>
              <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/officer/dashboard" element={<OfficerDashboard />} />
                <Route path="/service-catalog" element={<ServiceCatalog />} />
                <Route path="/request/phone" element={<PhoneRequestForm />} />
                <Route path="/request/submitted" element={<RequestSubmitted />} />
                <Route path="/request/status" element={<RequestStatus />} />
                <Route path="/commander/dashboard" element={<CommanderDashboard />} />
                <Route path="/commander/approvals" element={<ApprovalsInbox />} />
                <Route path="/commander/approval-detail" element={<ApprovalDetail />} />
                <Route path="/request/status-approved" element={<StatusApproved />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </RouteLayout>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </UserProvider>
  </I18nProvider>
);

export default App;
