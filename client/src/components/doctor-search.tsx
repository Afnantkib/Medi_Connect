import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Star, DollarSign, Calendar } from "lucide-react";

const specialties = [
  "All Specialties",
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

export default function DoctorSearch() {
  const [specialty, setSpecialty] = useState("");
  const [location, setLocation] = useState("");
  const [searchDate, setSearchDate] = useState("");

  const { data: doctors, isLoading, refetch } = useQuery({
    queryKey: ["/api/doctors/search", { specialty: specialty !== "All Specialties" ? specialty : "", location }],
    enabled: false,
  });

  const handleSearch = () => {
    refetch();
  };

  return (
    <div className="space-y-6">
      {/* Search Form */}
      <div className="grid md:grid-cols-4 gap-4">
        <Select value={specialty} onValueChange={setSpecialty}>
          <SelectTrigger>
            <SelectValue placeholder="All Specialties" />
          </SelectTrigger>
          <SelectContent>
            {specialties.map((spec) => (
              <SelectItem key={spec} value={spec}>
                {spec}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Input
          placeholder="Enter city or zip code"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <Input
          type="date"
          value={searchDate}
          onChange={(e) => setSearchDate(e.target.value)}
        />

        <Button onClick={handleSearch} className="bg-medical-blue hover:bg-medical-deep">
          <Search className="mr-2 h-4 w-4" />
          Search Doctors
        </Button>
      </div>

      {/* Search Results */}
      {isLoading && (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-4">
                <div className="flex space-x-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {doctors && doctors.length === 0 && (
        <div className="text-center py-8">
          <Search className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <p className="text-gray-500">No doctors found matching your criteria</p>
        </div>
      )}

      {doctors && doctors.length > 0 && (
        <div className="space-y-4">
          {doctors.map((doctor: any) => (
            <Card key={doctor.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex space-x-4">
                    <div className="w-16 h-16 bg-medical-light rounded-full flex items-center justify-center">
                      <span className="text-medical-blue font-semibold text-lg">
                        {doctor.user.firstName?.[0]}{doctor.user.lastName?.[0]}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-neutral-800">
                        Dr. {doctor.user.firstName} {doctor.user.lastName}
                      </h3>
                      <p className="text-medical-blue font-medium">{doctor.specialty}</p>
                      
                      <div className="flex items-center space-x-4 mt-2 text-sm text-neutral-600">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-500 mr-1" />
                          <span>{doctor.rating || "5.0"}</span>
                          <span className="ml-1">({doctor.totalRatings || 0} reviews)</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>{doctor.clinicAddress?.split(',')[0] || "Location not specified"}</span>
                        </div>
                        <div className="flex items-center">
                          <DollarSign className="h-4 w-4 mr-1" />
                          <span>${doctor.consultationFee || "0"}</span>
                        </div>
                      </div>

                      {doctor.bio && (
                        <p className="text-neutral-600 text-sm mt-2 line-clamp-2">
                          {doctor.bio}
                        </p>
                      )}

                      <div className="flex items-center space-x-2 mt-3">
                        {doctor.isVerified && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            Verified
                          </Badge>
                        )}
                        <Badge variant="outline">
                          {doctor.experience || 0}+ years experience
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2">
                    <Button className="bg-medical-blue hover:bg-medical-deep">
                      <Calendar className="mr-2 h-4 w-4" />
                      Book Appointment
                    </Button>
                    <Button variant="outline" className="border-medical-blue text-medical-blue hover:bg-medical-light">
                      View Profile
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
