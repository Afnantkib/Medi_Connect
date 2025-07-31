import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Heart, Calendar, Shield, Clock, User, UserRound, Bell, Star } from "lucide-react";

export default function Landing() {
  const navigate = useNavigate();
  const [patientModalOpen, setPatientModalOpen] = useState(false);
  const [doctorModalOpen, setDoctorModalOpen] = useState(false);

  const handleLogin = () => {
    // For demo purposes, redirect to patient dashboard
    // In a real app, this would handle authentication
    navigate("/patient/dashboard");
  };

  const handlePatientRegister = () => {
    setPatientModalOpen(false);
    navigate("/patient/register");
  };

  const handleDoctorRegister = () => {
    setDoctorModalOpen(false);
    navigate("/doctor/register");
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-medical-blue rounded-lg flex items-center justify-center">
                <Heart className="text-white text-lg" />
              </div>
              <span className="text-xl font-semibold text-neutral-800">MediConnect</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-neutral-600 hover:text-medical-blue transition-colors">Find Doctors</a>
              <a href="#" className="text-neutral-600 hover:text-medical-blue transition-colors">About</a>
              <a href="#" className="text-neutral-600 hover:text-medical-blue transition-colors">Contact</a>
              <Button onClick={handleLogin} className="bg-medical-blue text-white hover:bg-medical-deep">
                Login
              </Button>
            </div>
            
            <div className="md:hidden">
              <Button variant="ghost" size="sm">
                <i className="fas fa-bars text-xl"></i>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-medical-light to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-6">
                Book Doctor Appointments with Ease
              </h1>
              <p className="text-lg text-neutral-600 mb-8">
                Connect with qualified healthcare professionals. Schedule appointments, manage your health records, and get the care you deserve.
              </p>
              
              {/* Dual Login Options */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <Button
                  onClick={() => setPatientModalOpen(true)}
                  className="bg-medical-blue text-white px-8 py-4 h-auto hover:bg-medical-deep transition-all transform hover:scale-105 shadow-lg"
                >
                  <div className="flex items-center justify-center space-x-3">
                    <User className="text-xl" />
                    <div className="text-left">
                      <div className="font-semibold">Patient</div>
                      <div className="text-sm opacity-90">Book Appointments</div>
                    </div>
                  </div>
                </Button>
                
                <Button
                  onClick={() => setDoctorModalOpen(true)}
                  variant="outline"
                  className="border-2 border-medical-blue text-medical-blue px-8 py-4 h-auto hover:bg-medical-blue hover:text-white transition-all transform hover:scale-105 shadow-lg"
                >
                  <div className="flex items-center justify-center space-x-3">
                    <UserRound className="text-xl" />
                    <div className="text-left">
                      <div className="font-semibold">Doctor</div>
                      <div className="text-sm opacity-75">Manage Practice</div>
                    </div>
                  </div>
                </Button>
              </div>
              
              {/* Features */}
              <div className="grid sm:grid-cols-3 gap-6 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-medical-blue bg-opacity-10 rounded-full flex items-center justify-center mb-3">
                    <Calendar className="text-medical-blue text-lg" />
                  </div>
                  <span className="text-sm font-medium text-neutral-600">Easy Booking</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-medical-blue bg-opacity-10 rounded-full flex items-center justify-center mb-3">
                    <Shield className="text-medical-blue text-lg" />
                  </div>
                  <span className="text-sm font-medium text-neutral-600">Secure Platform</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-medical-blue bg-opacity-10 rounded-full flex items-center justify-center mb-3">
                    <Clock className="text-medical-blue text-lg" />
                  </div>
                  <span className="text-sm font-medium text-neutral-600">24/7 Support</span>
                </div>
              </div>
            </div>
            
            <div className="hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Medical professionals in a modern clinic" 
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Patient Login Modal */}
      <Dialog open={patientModalOpen} onOpenChange={setPatientModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="w-16 h-16 bg-medical-light rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="text-medical-blue text-2xl" />
            </div>
            <DialogTitle className="text-center text-2xl font-bold text-neutral-800">
              Patient Login
            </DialogTitle>
            <DialogDescription className="text-center text-neutral-600">
              Access your health dashboard
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="patient-email">Email Address</Label>
              <Input
                id="patient-email"
                type="email"
                placeholder="patient@example.com"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="patient-password">Password</Label>
              <Input
                id="patient-password"
                type="password"
                placeholder="••••••••"
                className="mt-2"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id="patient-remember" />
                <Label htmlFor="patient-remember" className="text-sm">Remember me</Label>
              </div>
              <a href="#" className="text-sm text-medical-blue hover:underline">Forgot password?</a>
            </div>
            <Button onClick={handleLogin} className="w-full bg-medical-blue hover:bg-medical-deep">
              Sign In
            </Button>
            <div className="text-center">
              <span className="text-sm text-neutral-600">Don't have an account? </span>
              <Button variant="link" onClick={handlePatientRegister} className="text-sm p-0 h-auto">
                Sign up
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Doctor Login Modal */}
      <Dialog open={doctorModalOpen} onOpenChange={setDoctorModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="w-16 h-16 bg-medical-light rounded-full flex items-center justify-center mx-auto mb-4">
              <UserRound className="text-medical-blue text-2xl" />
            </div>
            <DialogTitle className="text-center text-2xl font-bold text-neutral-800">
              Doctor Login
            </DialogTitle>
            <DialogDescription className="text-center text-neutral-600">
              Manage your practice
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="doctor-email">Email Address</Label>
              <Input
                id="doctor-email"
                type="email"
                placeholder="doctor@example.com"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="doctor-password">Password</Label>
              <Input
                id="doctor-password"
                type="password"
                placeholder="••••••••"
                className="mt-2"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id="doctor-remember" />
                <Label htmlFor="doctor-remember" className="text-sm">Remember me</Label>
              </div>
              <a href="#" className="text-sm text-medical-blue hover:underline">Forgot password?</a>
            </div>
            <Button onClick={handleLogin} className="w-full bg-medical-blue hover:bg-medical-deep">
              Sign In
            </Button>
            <div className="text-center">
              <span className="text-sm text-neutral-600">New to MediConnect? </span>
              <Button variant="link" onClick={handleDoctorRegister} className="text-sm p-0 h-auto">
                Join as Doctor
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}