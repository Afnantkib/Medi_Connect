import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { z } from "zod";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Heart, UserRound, Phone, MapPin, Award, DollarSign } from "lucide-react";

const doctorRegistrationSchema = z.object({
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  licenseNumber: z.string().min(1, "Medical license number is required"),
  specialty: z.string().min(1, "Specialty is required"),
  experience: z.number().min(0, "Experience must be a positive number"),
  clinicAddress: z.string().min(1, "Clinic address is required"),
  consultationFee: z.string().min(1, "Consultation fee is required"),
  bio: z.string().optional(),
  qualifications: z.string().min(1, "Qualifications are required"),
});

type DoctorRegistrationForm = z.infer<typeof doctorRegistrationSchema>;

const specialties = [
  "Cardiology",
  "Dermatology",
  "Endocrinology",
  "Gastroenterology",
  "Neurology",
  "Oncology",
  "Orthopedics",
  "Pediatrics",
  "Psychiatry",
  "Radiology",
  "Surgery",
  "Urology",
];

const experienceRanges = [
  { value: 2, label: "1-5 years" },
  { value: 7, label: "6-10 years" },
  { value: 12, label: "11-15 years" },
  { value: 17, label: "16-20 years" },
  { value: 25, label: "20+ years" },
];

export default function DoctorRegistration() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  const form = useForm<DoctorRegistrationForm>({
    resolver: zodResolver(doctorRegistrationSchema),
    defaultValues: {
      phone: "",
      licenseNumber: "",
      specialty: "",
      experience: 0,
      clinicAddress: "",
      consultationFee: "",
      bio: "",
      qualifications: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: DoctorRegistrationForm) => {
      await apiRequest("POST", "/api/doctors/register", {
        ...data,
        consultationFee: parseFloat(data.consultationFee),
      });
    },
    onSuccess: () => {
      toast({
        title: "Registration successful!",
        description: "Your doctor profile has been created and is pending verification.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      setLocation("/doctor/dashboard");
    },
    onError: (error) => {
      toast({
        title: "Registration failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: DoctorRegistrationForm) => {
    mutation.mutate(data);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <Heart className="mx-auto h-12 w-12 text-medical-blue mb-4" />
              <h2 className="text-2xl font-bold">Please log in first</h2>
              <Button 
                onClick={() => window.location.href = "/api/login"}
                className="mt-4 bg-medical-blue hover:bg-medical-deep"
              >
                Log In
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-medical-blue rounded-lg flex items-center justify-center">
                <Heart className="text-white text-lg" />
              </div>
              <span className="text-xl font-semibold text-neutral-800">MediConnect</span>
              <span className="text-sm text-neutral-500">| Doctor Registration</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card>
          <CardHeader>
            <div className="text-center">
              <div className="w-16 h-16 bg-medical-light rounded-full flex items-center justify-center mx-auto mb-4">
                <UserRound className="text-medical-blue text-2xl" />
              </div>
              <CardTitle className="text-2xl font-bold text-neutral-800">
                Join Our Healthcare Network
              </CardTitle>
              <p className="text-neutral-600 mt-2">
                Complete your professional profile to start managing appointments
              </p>
            </div>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* User Info Display */}
                <div className="bg-medical-light rounded-lg p-4">
                  <h3 className="font-semibold text-neutral-800 mb-2">Account Information</h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-neutral-600">Name:</span>
                      <span className="ml-2 font-medium">
                        Dr. {user?.firstName} {user?.lastName}
                      </span>
                    </div>
                    <div>
                      <span className="text-neutral-600">Email:</span>
                      <span className="ml-2 font-medium">{user?.email}</span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center">
                          <Phone className="mr-2 h-4 w-4" />
                          Phone Number
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="+1 (555) 123-4567" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="licenseNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Medical License Number</FormLabel>
                        <FormControl>
                          <Input placeholder="ML123456789" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="specialty"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Specialty</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your specialty" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {specialties.map((specialty) => (
                              <SelectItem key={specialty} value={specialty}>
                                {specialty}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="experience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Years of Experience</FormLabel>
                        <Select onValueChange={(value) => field.onChange(parseInt(value))} defaultValue={field.value.toString()}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select experience range" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {experienceRanges.map((range) => (
                              <SelectItem key={range.value} value={range.value.toString()}>
                                {range.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="clinicAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <MapPin className="mr-2 h-4 w-4" />
                        Clinic Address
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter your clinic or practice address"
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="consultationFee"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <DollarSign className="mr-2 h-4 w-4" />
                        Consultation Fee (USD)
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="150"
                          min="0"
                          step="0.01"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="qualifications"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <Award className="mr-2 h-4 w-4" />
                        Qualifications & Certifications
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="List your medical degrees, certifications, and qualifications..."
                          className="resize-none"
                          rows={3}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="bio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Professional Bio (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell patients about your background, approach to medicine, and what makes you unique..."
                          className="resize-none"
                          rows={4}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <Award className="h-5 w-5 text-amber-500 mr-2" />
                    <span className="text-sm font-medium text-amber-800">Verification Required</span>
                  </div>
                  <p className="text-sm text-amber-700 mt-1">
                    Your profile will be reviewed and verified by our team before you can start accepting patients.
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-medical-blue hover:bg-medical-deep"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? "Creating Profile..." : "Complete Registration"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
