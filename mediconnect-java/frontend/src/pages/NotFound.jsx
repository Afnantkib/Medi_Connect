import React from 'react';
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-medical-blue rounded-lg flex items-center justify-center mx-auto mb-6">
          <Heart className="text-white text-2xl" />
        </div>
        <h1 className="text-4xl font-bold text-neutral-800 mb-4">404 - Page Not Found</h1>
        <p className="text-neutral-600 mb-8">The page you're looking for doesn't exist.</p>
        <Button 
          onClick={() => navigate('/')}
          className="bg-medical-blue hover:bg-medical-deep"
        >
          Go Back Home
        </Button>
      </div>
    </div>
  );
}