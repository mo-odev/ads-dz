import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AdminDashboard from './pages/AdminDashboard';


import { CampaignBuilder } from "./components/CampaignBuilder";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/create" element={<Index />} />
          <Route path="/edit/:id" element={<Index />} />
          <Route path="/duplicate/:id" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/campaing-build" element={<CampaignBuilder/>} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="/" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
