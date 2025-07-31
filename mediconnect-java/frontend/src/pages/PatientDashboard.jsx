import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Calendar, Clock, User } from "lucide-react";

export default function PatientDashboard() {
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
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-neutral-600">Welcome, Patient</span>
              <Button variant="outline" size="sm">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-800 mb-2">Patient Dashboard</h1>
          <p className="text-neutral-600">Manage your appointments and health records</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <Calendar className="mr-2 text-medical-blue" />
                Upcoming Appointments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-medical-blue">3</p>
              <p className="text-sm text-neutral-600">Next: Tomorrow 2:00 PM</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <Clock className="mr-2 text-medical-blue" />
                Past Appointments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-neutral-600">12</p>
              <p className="text-sm text-neutral-600">Total completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <User className="mr-2 text-medical-blue" />
                Doctors
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-neutral-600">5</p>
              <p className="text-sm text-neutral-600">In your network</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Button className="bg-medical-blue hover:bg-medical-deep">
                  Book Appointment
                </Button>
                <Button variant="outline">
                  View Records
                </Button>
                <Button variant="outline">
                  Find Doctors
                </Button>
                <Button variant="outline">
                  Emergency Contact
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}