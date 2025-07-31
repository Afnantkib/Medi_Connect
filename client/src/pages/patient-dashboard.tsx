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
import DoctorSearch from "@/components/doctor-search";
import AppointmentBooking from "@/components/appointment-booking";
import { Calendar, TrendingUp, Star, Clock, UserRound, Phone, MapPin, ChevronRight } from "lucide-react";
import { format } from "date-fns";

export default function PatientDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  // Redirect to registration if no patient profile
  useEffect(() => {
    if (!isLoading && isAuthenticated && user && !user.patient) {
      setLocation("/patient/register");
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
    queryKey: ["/api/appointments/patient"],
    enabled: !!user?.patient,
  });

  if (isLoading || !user?.patient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-medical-blue"></div>
      </div>
    );
  }

  const upcomingAppointments = appointments?.filter((apt: any) => 
    new Date(`${apt.appointmentDate} ${apt.appointmentTime}`) > new Date() && 
    apt.status !== 'cancelled'
  ) || [];

  const nextAppointment = upcomingAppointments[0];
  const totalAppointments = appointments?.length || 0;
  const pendingReviews = appointments?.filter((apt: any) => 
    apt.status === 'completed' && !apt.review
  )?.length || 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation userType="patient" user={user} />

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
                    <UserRound className="mr-3 h-4 w-4" />
                    Book Appointment
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Clock className="mr-3 h-4 w-4" />
                    My Appointments
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Star className="mr-3 h-4 w-4" />
                    Reviews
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
                Welcome back, {user.firstName || 'Patient'}!
              </h1>
              <p className="text-neutral-600 mt-2">Manage your health appointments and records</p>
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-neutral-600">Next Appointment</p>
                      <p className="text-2xl font-bold text-neutral-800">
                        {nextAppointment ? format(new Date(nextAppointment.appointmentDate), 'MMM dd') : 'None'}
                      </p>
                      {nextAppointment && (
                        <p className="text-sm text-neutral-500">
                          Dr. {nextAppointment.doctor.user.firstName} {nextAppointment.doctor.user.lastName}
                        </p>
                      )}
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
                      <p className="text-sm text-neutral-600">Total Appointments</p>
                      <p className="text-2xl font-bold text-neutral-800">{totalAppointments}</p>
                      <p className="text-sm text-success-green">+{upcomingAppointments.length} upcoming</p>
                    </div>
                    <div className="w-12 h-12 bg-success-green bg-opacity-10 rounded-full flex items-center justify-center">
                      <TrendingUp className="text-success-green text-lg" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-neutral-600">Pending Reviews</p>
                      <p className="text-2xl font-bold text-neutral-800">{pendingReviews}</p>
                      <p className="text-sm text-amber-500">Rate your visits</p>
                    </div>
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                      <Star className="text-amber-500 text-lg" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Find Doctors Section */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Find Doctors</CardTitle>
              </CardHeader>
              <CardContent>
                <DoctorSearch />
              </CardContent>
            </Card>

            {/* Upcoming Appointments */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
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
                ) : upcomingAppointments.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-500">No upcoming appointments</p>
                    <Button className="mt-4 bg-medical-blue hover:bg-medical-deep">
                      Book Your First Appointment
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {upcomingAppointments.slice(0, 3).map((appointment: any) => (
                      <div key={appointment.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-medical-light rounded-full flex items-center justify-center">
                              <UserRound className="text-medical-blue" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-neutral-800">
                                Dr. {appointment.doctor.user.firstName} {appointment.doctor.user.lastName}
                              </h3>
                              <p className="text-sm text-neutral-600">{appointment.doctor.specialty}</p>
                              <p className="text-sm text-neutral-500">
                                {format(new Date(appointment.appointmentDate), 'MMM dd, yyyy')} at {appointment.appointmentTime}
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Badge variant="outline" className="border-medical-blue text-medical-blue">
                              {appointment.status}
                            </Badge>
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
          </div>
        </div>
      </div>
    </div>
  );
}
