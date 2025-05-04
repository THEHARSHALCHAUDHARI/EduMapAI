import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import SubjectBrowser from "@/pages/guest/SubjectBrowser";
import ContentViewer from "@/pages/guest/ContentViewer";
import Browse from "@/pages/browse/Browse";
import Dashboard from "@/pages/dashboard/Dashboard";
import Progress from "@/pages/dashboard/Progress";
import Planner from "@/pages/dashboard/Planner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/contexts/AuthContext";
import { useAuth } from "@/contexts/AuthContext";

function PrivateRoute({ component: Component, ...rest }: { component: React.ComponentType; [key: string]: any }) {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <Component {...rest} /> : <Redirect to="/Home" />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/Home" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/browse" component={Browse} />
      <Route path="/subjects" component={SubjectBrowser} />
      <Route path="/content/:id" component={ContentViewer} />
      <PrivateRoute path="/dashboard" component={Dashboard} />
      <PrivateRoute path="/progress" component={Progress} />
      <PrivateRoute path="/planner" component={Planner} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              <Router />
            </main>
            <Footer />
          </div>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
