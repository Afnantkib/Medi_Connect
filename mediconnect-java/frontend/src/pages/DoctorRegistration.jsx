import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, UserRound } from "lucide-react";

export default function DoctorRegistration() {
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
              <UserRound className="text-medical-blue text-2xl" />
            </div>
            <CardTitle className="text-2xl font-bold text-neutral-800">Doctor Registration</CardTitle>
            <p className="text-neutral-600">Join our network of healthcare professionals</p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="Dr. Jane" className="mt-2" />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Smith" className="mt-2" />
              </div>
            </div>
            
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="dr.smith@hospital.com" className="mt-2" />
            </div>
            
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" placeholder="+1 (555) 123-4567" className="mt-2" />
            </div>
            
            <div>
              <Label htmlFor="licenseNumber">Medical License Number</Label>
              <Input id="licenseNumber" placeholder="MD123456789" className="mt-2" />
            </div>
            
            <div>
              <Label htmlFor="specialty">Specialty</Label>
              <Input id="specialty" placeholder="Cardiology" className="mt-2" />
            </div>
            
            <div>
              <Label htmlFor="experience">Years of Experience</Label>
              <Input id="experience" type="number" placeholder="10" className="mt-2" />
            </div>
            
            <div>
              <Label htmlFor="clinicAddress">Clinic Address</Label>
              <Input id="clinicAddress" placeholder="123 Medical Center Dr, City, State 12345" className="mt-2" />
            </div>
            
            <div>
              <Label htmlFor="consultationFee">Consultation Fee ($)</Label>
              <Input id="consultationFee" type="number" placeholder="150" className="mt-2" />
            </div>
            
            <div>
              <Label htmlFor="qualifications">Qualifications</Label>
              <Input id="qualifications" placeholder="MD, PhD, Board Certified" className="mt-2" />
            </div>
            
            <div>
              <Label htmlFor="bio">Bio</Label>
              <Input id="bio" placeholder="Brief description of your practice and expertise" className="mt-2" />
            </div>
            
            <Button className="w-full bg-medical-blue hover:bg-medical-deep">
              Submit Application
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}