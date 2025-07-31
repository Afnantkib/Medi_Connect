import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Landing from "@/pages/landing";
import PatientDashboard from "@/pages/patient-dashboard";
import DoctorDashboard from "@/pages/doctor-dashboard";
import PatientRegistration from "@/pages/patient-registration";
import DoctorRegistration from "@/pages/doctor-registration";
import NotFound from "@/pages/not-found";

function Router() {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-medical-blue"></div>
      </div>
    );
  }

  return (
    <Switch>
      {!isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/patient/register" component={PatientRegistration} />
          <Route path="/doctor/register" component={DoctorRegistration} />
        </>
      ) : (
        <>
          {/* Redirect to appropriate dashboard based on user type */}
          <Route path="/">
            {user?.userType === 'doctor' ? <DoctorDashboard /> : 
             user?.userType === 'patient' ? <PatientDashboard /> : 
             <Landing />}
          </Route>
          <Route path="/patient/dashboard" component={PatientDashboard} />
          <Route path="/doctor/dashboard" component={DoctorDashboard} />
          <Route path="/patient/register" component={PatientRegistration} />
          <Route path="/doctor/register" component={DoctorRegistration} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
