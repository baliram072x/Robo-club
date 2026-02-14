// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { ThemeProvider } from "next-themes";
// import Index from "./pages/Index";
// import RobotDetail from "./pages/RobotDetail";
// import NotFound from "./pages/NotFound";

// import Build from "./components/Build";
// import Collaborate from "./components/Collaborate";
// import Compete from "./components/Compete";



// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
//       <TooltipProvider>
//         <Toaster />
//         <Sonner />
//         <BrowserRouter>
//           <Routes>
//             <Route path="/" element={<Index />} />
//             <Route path="/robot/:slug" element={<RobotDetail />} />
//             {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
//             <Route path="/build" element={<Build />} />
//             <Route path="/collaborate" element={<Collaborate />} />
//             <Route path="/compete" element={<Compete />} />

//             <Route path="*" element={<NotFound />} />
//           </Routes>
//         </BrowserRouter>
//       </TooltipProvider>
//     </ThemeProvider>
//   </QueryClientProvider>
// );

// export default App;


import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import RobotDetail from "./pages/RobotDetail";
import NotFound from "./pages/NotFound";

// Sahi casing ke saath imports
import Build from "./components/Build";
import Collaborate from "./components/Collaborate";
import Compete from "./components/Compete";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Main Pages */}
            <Route path="/" element={<Index />} />
            <Route path="/robot/:slug" element={<RobotDetail />} />
            
            {/* Custom Routes: 
               Vercel/Linux ke liye path ko small letters mein rakhna best practice hai, 
               lekin component ka naam hamesha Capital rakhein.
            */}
            <Route path="/build" element={<Build />} />
            <Route path="/collaborate" element={<Collaborate />} />
            <Route path="/compete" element={<Compete />} />

            {/* Catch-all route (Hamesha last mein hona chahiye) */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;



// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { ThemeProvider } from "next-themes";
// import Index from "./pages/Index";
// import RobotDetail from "./pages/RobotDetail";
// import NotFound from "./pages/NotFound";

// // Imports with consistent casing
// // import Build from "@/components/Build";
// // import Collaborate from "@/components/Collaborate"; // 'C' ko 'c' karke dekhiye agar error aaye
// // import Compete from "@/components/Compete";

// import Build from "./components/Build";
// import Collaborate from "./components/Collaborate";
// import Compete from "./components/Compete";

// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
//       <TooltipProvider>
//         <Toaster />
//         <Sonner />
//         <BrowserRouter>
//           <Routes>
//             <Route path="/" element={<Index />} />
//             <Route path="/robot/:slug" element={<RobotDetail />} />
            
//             {/* Custom Routes */}
//             <Route path="/Build" element={<Build />} />
//             <Route path="/Collaborate" element={<Collaborate />} />
//             <Route path="/Compete" element={<Compete />} />

//             {/* Catch-all route */}
//             <Route path="*" element={<NotFound />} />
//           </Routes>
//         </BrowserRouter>
//       </TooltipProvider>
//     </ThemeProvider>
//   </QueryClientProvider>
// );

// export default App;