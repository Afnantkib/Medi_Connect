import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, User } from "lucide-react";

export default function PatientRegistration() {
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
          </div>
        </div>
      </nav>

      {/* Registration Form */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-medical-light rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="text-medical-blue text-2xl" />
            </div>
            <CardTitle className="text-2xl font-bold text-neutral-800">Patient Registration</CardTitle>
            <p className="text-neutral-600">Create your account to book appointments</p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="John" className="mt-2" />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Doe" className="mt-2" />
              </div>
            </div>
            
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="john.doe@example.com" className="mt-2" />
            </div>
            
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" placeholder="+1 (555) 123-4567" className="mt-2" />
            </div>
            
            <div>
              <Label htmlFor="dateOfBirth">Date of Birth</Label>
              <Input id="dateOfBirth" type="date" className="mt-2" />
            </div>
            
            <div>
              <Label htmlFor="address">Address</Label>
              <Input id="address" placeholder="123 Main St, City, State 12345" className="mt-2" />
            </div>
            
            <div>
              <Label htmlFor="emergencyContact">Emergency Contact</Label>
              <Input id="emergencyContact" placeholder="Emergency contact name and phone" className="mt-2" />
            </div>
            
            <div>
              <Label htmlFor="medicalHistory">Medical History (Optional)</Label>
              <Input id="medicalHistory" placeholder="Any relevant medical history" className="mt-2" />
            </div>
            
            <Button className="w-full bg-medical-blue hover:bg-medical-deep">
              Create Account
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}