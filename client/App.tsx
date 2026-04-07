import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Layout } from "@/components/Layout";
import { AuthProvider } from "./context/AuthContext";

// Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import Category from "./pages/Category";
import Account from "./pages/Account";

const queryClient = new QueryClient();

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <Routes>
              {/* Auth Routes - No Layout */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Protected Routes - With Layout */}
              <Route
                path="/dashboard"
                element={
                  <Layout>
                    <Dashboard />
                  </Layout>
                }
              />
              <Route
                path="/transactions"
                element={
                  <Layout>
                    <Transactions />
                  </Layout>
                }
              />
              <Route
                path="/settings"
                element={
                  <Layout>
                    <Settings />
                  </Layout>
                }
              />
              <Route
                path="/category"
                element={
                  <Layout>
                    <Category />
                  </Layout>
                }
              />
              <Route
                path="/account"
                element={
                  <Layout>
                    <Account />
                  </Layout>
                }
              />

              {/* Root redirect */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </TooltipProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </AuthProvider>
  </BrowserRouter>
);

declare global {
  interface Window {
    _reactRoot?: ReturnType<typeof createRoot>;
    _reactAppInitialized?: boolean;
  }
}

const initializeApp = () => {
  // Skip if already initialized
  if (window._reactAppInitialized) return;

  const rootElement = document.getElementById("root");
  if (!rootElement) return;

  window._reactRoot = createRoot(rootElement);
  window._reactRoot.render(<App />);
  window._reactAppInitialized = true;
};

// Initialize on DOMContentLoaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp, { once: true });
} else {
  initializeApp();
}

// HMR support - re-render without creating new root
if (import.meta.hot) {
  import.meta.hot.accept(() => {
    if (window._reactRoot) {
      window._reactRoot.render(<App />);
    }
  });
}
