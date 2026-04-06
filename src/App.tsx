import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

// 1. WE ADDED THIS IMPORT FOR YOUR NEW LOGIN FRONT-DOOR!
import Index from "./pages/Index"; 

import Monitor from "./pages/Monitor";
import Analyzer from "./pages/Analyzer";
import History from "./pages/History";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <Routes>
          
          {/* 2. WE CHANGED THIS SO '/' GOES TO INDEX FIRST! */}
          <Route path="/" element={<Index />} />
          
          {/* 3. WE ADDED THIS SO YOU CAN STILL REACH MONITOR LATER */}
          <Route path="/monitor" element={<Monitor />} />
          
          <Route path="/analyzer" element={<Analyzer />} />
          <Route path="/history" element={<History />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;