import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  insertPatientSchema, 
  insertDoctorSchema, 
  insertAppointmentSchema,
  insertAvailabilitySchema,
  insertReviewSchema 
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userWithProfile = await storage.getUserWithProfile(userId);
      res.json(userWithProfile);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Patient registration
  app.post('/api/patients/register', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userData = insertPatientSchema.parse({ ...req.body, userId });
      
      // Update user type
      await storage.upsertUser({
        id: userId,
        email: req.user.claims.email,
        firstName: req.user.claims.first_name,
        lastName: req.user.claims.last_name,
        profileImageUrl: req.user.claims.profile_image_url,
        userType: 'patient'
      });

      const patient = await storage.createPatient(userData);
      res.json(patient);
    } catch (error) {
      console.error("Error creating patient:", error);
      res.status(400).json({ message: "Failed to create patient profile" });
    }
  });

  // Doctor registration
  app.post('/api/doctors/register', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userData = insertDoctorSchema.parse({ ...req.body, userId });
      
      // Update user type
      await storage.upsertUser({
        id: userId,
        email: req.user.claims.email,
        firstName: req.user.claims.first_name,
        lastName: req.user.claims.last_name,
        profileImageUrl: req.user.claims.profile_image_url,
        userType: 'doctor'
      });

      const doctor = await storage.createDoctor(userData);
      res.json(doctor);
    } catch (error) {
      console.error("Error creating doctor:", error);
      res.status(400).json({ message: "Failed to create doctor profile" });
    }
  });

  // Search doctors
  app.get('/api/doctors/search', async (req, res) => {
    try {
      const { specialty, location, page = 1, limit = 20 } = req.query;
      const offset = (Number(page) - 1) * Number(limit);
      
      const doctors = await storage.searchDoctors({
        specialty: specialty as string,
        location: location as string,
        limit: Number(limit),
        offset,
      });
      
      res.json(doctors);
    } catch (error) {
      console.error("Error searching doctors:", error);
      res.status(500).json({ message: "Failed to search doctors" });
    }
  });

  // Get doctor details
  app.get('/api/doctors/:id', async (req, res) => {
    try {
      const doctor = await storage.getDoctorById(req.params.id);
      if (!doctor) {
        return res.status(404).json({ message: "Doctor not found" });
      }
      res.json(doctor);
    } catch (error) {
      console.error("Error fetching doctor:", error);
      res.status(500).json({ message: "Failed to fetch doctor" });
    }
  });

  // Book appointment
  app.post('/api/appointments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const patient = await storage.getPatient(userId);
      
      if (!patient) {
        return res.status(400).json({ message: "Patient profile required" });
      }

      const appointmentData = insertAppointmentSchema.parse({
        ...req.body,
        patientId: patient.id,
      });

      const appointment = await storage.createAppointment(appointmentData);
      res.json(appointment);
    } catch (error) {
      console.error("Error booking appointment:", error);
      res.status(400).json({ message: "Failed to book appointment" });
    }
  });

  // Get patient appointments
  app.get('/api/appointments/patient', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const patient = await storage.getPatient(userId);
      
      if (!patient) {
        return res.status(404).json({ message: "Patient profile not found" });
      }

      const appointments = await storage.getAppointmentsByPatient(patient.id);
      res.json(appointments);
    } catch (error) {
      console.error("Error fetching patient appointments:", error);
      res.status(500).json({ message: "Failed to fetch appointments" });
    }
  });

  // Get doctor appointments
  app.get('/api/appointments/doctor', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const doctor = await storage.getDoctor(userId);
      
      if (!doctor) {
        return res.status(404).json({ message: "Doctor profile not found" });
      }

      const appointments = await storage.getAppointmentsByDoctor(doctor.id);
      res.json(appointments);
    } catch (error) {
      console.error("Error fetching doctor appointments:", error);
      res.status(500).json({ message: "Failed to fetch appointments" });
    }
  });

  // Update appointment status
  app.patch('/api/appointments/:id/status', isAuthenticated, async (req: any, res) => {
    try {
      const { status } = req.body;
      const statusSchema = z.object({
        status: z.enum(['pending', 'confirmed', 'completed', 'cancelled'])
      });
      
      statusSchema.parse({ status });
      
      const appointment = await storage.updateAppointmentStatus(req.params.id, status);
      res.json(appointment);
    } catch (error) {
      console.error("Error updating appointment status:", error);
      res.status(400).json({ message: "Failed to update appointment status" });
    }
  });

  // Get doctor availability
  app.get('/api/doctors/:id/availability', async (req, res) => {
    try {
      const availability = await storage.getDoctorAvailability(req.params.id);
      res.json(availability);
    } catch (error) {
      console.error("Error fetching availability:", error);
      res.status(500).json({ message: "Failed to fetch availability" });
    }
  });

  // Set doctor availability
  app.post('/api/availability', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const doctor = await storage.getDoctor(userId);
      
      if (!doctor) {
        return res.status(400).json({ message: "Doctor profile required" });
      }

      const availabilityData = insertAvailabilitySchema.parse({
        ...req.body,
        doctorId: doctor.id,
      });

      const availability = await storage.createAvailability(availabilityData);
      res.json(availability);
    } catch (error) {
      console.error("Error setting availability:", error);
      res.status(400).json({ message: "Failed to set availability" });
    }
  });

  // Create review
  app.post('/api/reviews', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const patient = await storage.getPatient(userId);
      
      if (!patient) {
        return res.status(400).json({ message: "Patient profile required" });
      }

      const reviewData = insertReviewSchema.parse({
        ...req.body,
        patientId: patient.id,
      });

      const review = await storage.createReview(reviewData);
      res.json(review);
    } catch (error) {
      console.error("Error creating review:", error);
      res.status(400).json({ message: "Failed to create review" });
    }
  });

  // Get doctor reviews
  app.get('/api/doctors/:id/reviews', async (req, res) => {
    try {
      const reviews = await storage.getDoctorReviews(req.params.id);
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
