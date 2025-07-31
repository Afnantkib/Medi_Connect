import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/ui/navigation";
import { Calendar, Users, Clock, Star, UserRound, TrendingUp, ChevronRight } from "lucide-react";
import { format, isToday } from "date-fns";

export default function DoctorDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  // Redirect to registration if no doctor profile
  useEffect(() => {
    if (!isLoading && isAuthenticated && user && !user.doctor) {
      setLocation("/doctor/register");
    }
  }, [user, isAuthenticated, isLoading, setLocation]);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: appointments, isLoading: appointmentsLoading } = useQuery({
    queryKey: ["/api/appointments/doctor"],
    enabled: !!user?.doctor,
  });

  if (isLoading || !user?.doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-medical-blue"></div>
      </div>
    );
  }

  const todayAppointments = appointments?.filter((apt: any) => 
    isToday(new Date(apt.appointmentDate)) && apt.status !== 'cancelled'
  ) || [];

  const totalPatients = new Set(appointments?.map((apt: any) => apt.patientId)).size;
  const pendingRequests = appointments?.filter((apt: any) => apt.status === 'pending')?.length || 0;
  const rating = user.doctor.rating || "0.0";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation userType="doctor" user={user} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <nav className="space-y-2">
                  <Button variant="secondary" className="w-full justify-start bg-medical-light text-medical-blue">
                    <Calendar className="mr-3 h-4 w-4" />
                    Dashboard
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Clock className="mr-3 h-4 w-4" />
                    Appointments
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Users className="mr-3 h-4 w-4" />
                    Patients
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Star className="mr-3 h-4 w-4" />
                    Reviews
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <UserRound className="mr-3 h-4 w-4" />
                    Profile
                  </Button>
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Welcome */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-neutral-800">
                Welcome back, Dr. {user.firstName || user.lastName || 'Doctor'}!
              </h1>
              <p className="text-neutral-600 mt-2">Manage your practice and patient appointments</p>
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-neutral-600">Today's Appointments</p>
                      <p className="text-2xl font-bold text-neutral-800">{todayAppointments.length}</p>
                    </div>
                    <div className="w-12 h-12 bg-medical-light rounded-full flex items-center justify-center">
                      <Calendar className="text-medical-blue text-lg" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-neutral-600">Total Patients</p>
                      <p className="text-2xl font-bold text-neutral-800">{totalPatients}</p>
                    </div>
                    <div className="w-12 h-12 bg-success-green bg-opacity-10 rounded-full flex items-center justify-center">
                      <Users className="text-success-green text-lg" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-neutral-600">Pending Requests</p>
                      <p className="text-2xl font-bold text-neutral-800">{pendingRequests}</p>
                    </div>
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                      <Clock className="text-amber-500 text-lg" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-neutral-600">Rating</p>
                      <p className="text-2xl font-bold text-neutral-800">{rating}</p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Star className="text-yellow-500 text-lg" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Today's Schedule */}
            <Card className="mb-8">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Today's Schedule</CardTitle>
                  <Button className="bg-medical-blue hover:bg-medical-deep">
                    <Clock className="mr-2 h-4 w-4" />
                    Block Time
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {appointmentsLoading ? (
                  <div className="space-y-4">
                    {[1, 2].map((i) => (
                      <div key={i} className="animate-pulse border rounded-lg p-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                          <div className="flex-1 space-y-2">
                            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : todayAppointments.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-500">No appointments scheduled for today</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {todayAppointments.map((appointment: any) => (
                      <div key={appointment.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="text-center">
                              <p className="text-sm text-neutral-600">{appointment.appointmentTime}</p>
                              <p className="text-xs text-neutral-500">{appointment.duration} min</p>
                            </div>
                            <div>
                              <h3 className="font-semibold text-neutral-800">
                                {appointment.patient.user.firstName} {appointment.patient.user.lastName}
                              </h3>
                              <p className="text-sm text-neutral-600">{appointment.reason || 'General Consultation'}</p>
                              <p className="text-sm text-neutral-500">Patient ID: #{appointment.patient.id.slice(-6)}</p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            {appointment.status === 'confirmed' && (
                              <Button size="sm" className="bg-success-green hover:bg-green-600">
                                Start
                              </Button>
                            )}
                            <Button size="sm" variant="outline" className="border-medical-blue text-medical-blue hover:bg-medical-light">
                              <ChevronRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Pending Requests */}
            {pendingRequests > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Pending Appointment Requests</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {appointments?.filter((apt: any) => apt.status === 'pending').slice(0, 3).map((appointment: any) => (
                      <div key={appointment.id} className="border border-amber-200 bg-amber-50 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                              <Users className="text-amber-600" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-neutral-800">
                                {appointment.patient.user.firstName} {appointment.patient.user.lastName}
                              </h3>
                              <p className="text-sm text-neutral-600">
                                Requested: {format(new Date(appointment.appointmentDate), 'MMM dd, yyyy')} at {appointment.appointmentTime}
                              </p>
                              <p className="text-sm text-neutral-500">{appointment.reason || 'General Consultation'}</p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" className="bg-success-green hover:bg-green-600">
                              Accept
                            </Button>
                            <Button size="sm" variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                              Decline
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
