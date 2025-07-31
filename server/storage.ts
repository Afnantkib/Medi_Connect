import {
  users,
  patients,
  doctors,
  appointments,
  availability,
  reviews,
  type User,
  type UpsertUser,
  type InsertPatient,
  type Patient,
  type InsertDoctor,
  type Doctor,
  type InsertAppointment,
  type Appointment,
  type InsertAvailability,
  type Availability,
  type InsertReview,
  type Review,
  type UserWithProfile,
  type AppointmentWithDetails,
  type DoctorWithUser,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lte, ilike, desc, asc } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations - mandatory for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  getUserWithProfile(id: string): Promise<UserWithProfile | undefined>;
  
  // Patient operations
  createPatient(patient: InsertPatient): Promise<Patient>;
  getPatient(userId: string): Promise<Patient | undefined>;
  updatePatient(userId: string, updates: Partial<InsertPatient>): Promise<Patient>;
  
  // Doctor operations
  createDoctor(doctor: InsertDoctor): Promise<Doctor>;
  getDoctor(userId: string): Promise<Doctor | undefined>;
  getDoctorById(id: string): Promise<DoctorWithUser | undefined>;
  updateDoctor(userId: string, updates: Partial<InsertDoctor>): Promise<Doctor>;
  searchDoctors(filters: {
    specialty?: string;
    location?: string;
    limit?: number;
    offset?: number;
  }): Promise<DoctorWithUser[]>;
  
  // Appointment operations
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  getAppointmentsByPatient(patientId: string): Promise<AppointmentWithDetails[]>;
  getAppointmentsByDoctor(doctorId: string): Promise<AppointmentWithDetails[]>;
  getAppointment(id: string): Promise<AppointmentWithDetails | undefined>;
  updateAppointmentStatus(id: string, status: string): Promise<Appointment>;
  
  // Availability operations
  createAvailability(availability: InsertAvailability): Promise<Availability>;
  getDoctorAvailability(doctorId: string): Promise<Availability[]>;
  updateAvailability(id: string, updates: Partial<InsertAvailability>): Promise<Availability>;
  
  // Review operations
  createReview(review: InsertReview): Promise<Review>;
  getDoctorReviews(doctorId: string): Promise<Review[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations - mandatory for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.email,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getUserWithProfile(id: string): Promise<UserWithProfile | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .leftJoin(patients, eq(users.id, patients.userId))
      .leftJoin(doctors, eq(users.id, doctors.userId))
      .where(eq(users.id, id));

    if (!user) return undefined;

    return {
      ...user.users,
      patient: user.patients || undefined,
      doctor: user.doctors || undefined,
    };
  }

  // Patient operations
  async createPatient(patient: InsertPatient): Promise<Patient> {
    const [newPatient] = await db.insert(patients).values(patient).returning();
    return newPatient;
  }

  async getPatient(userId: string): Promise<Patient | undefined> {
    const [patient] = await db.select().from(patients).where(eq(patients.userId, userId));
    return patient;
  }

  async updatePatient(userId: string, updates: Partial<InsertPatient>): Promise<Patient> {
    const [patient] = await db
      .update(patients)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(patients.userId, userId))
      .returning();
    return patient;
  }

  // Doctor operations
  async createDoctor(doctor: InsertDoctor): Promise<Doctor> {
    const [newDoctor] = await db.insert(doctors).values(doctor).returning();
    return newDoctor;
  }

  async getDoctor(userId: string): Promise<Doctor | undefined> {
    const [doctor] = await db.select().from(doctors).where(eq(doctors.userId, userId));
    return doctor;
  }

  async getDoctorById(id: string): Promise<DoctorWithUser | undefined> {
    const [result] = await db
      .select()
      .from(doctors)
      .innerJoin(users, eq(doctors.userId, users.id))
      .where(eq(doctors.id, id));

    if (!result) return undefined;

    return {
      ...result.doctors,
      user: result.users,
    };
  }

  async updateDoctor(userId: string, updates: Partial<InsertDoctor>): Promise<Doctor> {
    const [doctor] = await db
      .update(doctors)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(doctors.userId, userId))
      .returning();
    return doctor;
  }

  async searchDoctors(filters: {
    specialty?: string;
    location?: string;
    limit?: number;
    offset?: number;
  }): Promise<DoctorWithUser[]> {
    let whereConditions = [eq(doctors.isVerified, true)];

    if (filters.specialty) {
      whereConditions.push(eq(doctors.specialty, filters.specialty));
    }

    if (filters.location) {
      whereConditions.push(ilike(doctors.clinicAddress, `%${filters.location}%`));
    }

    const results = await db
      .select()
      .from(doctors)
      .innerJoin(users, eq(doctors.userId, users.id))
      .where(and(...whereConditions))
      .orderBy(desc(doctors.rating))
      .limit(filters.limit || 20)
      .offset(filters.offset || 0);

    return results.map(result => ({
      ...result.doctors,
      user: result.users,
    }));
  }

  // Appointment operations
  async createAppointment(appointment: InsertAppointment): Promise<Appointment> {
    const [newAppointment] = await db.insert(appointments).values(appointment).returning();
    return newAppointment;
  }

  async getAppointmentsByPatient(patientId: string): Promise<AppointmentWithDetails[]> {
    const results = await db
      .select()
      .from(appointments)
      .innerJoin(patients, eq(appointments.patientId, patients.id))
      .innerJoin(doctors, eq(appointments.doctorId, doctors.id))
      .innerJoin(users, eq(patients.userId, users.id))
      .leftJoin(users as any, eq(doctors.userId, users.id))
      .where(eq(appointments.patientId, patientId))
      .orderBy(desc(appointments.appointmentDate), desc(appointments.appointmentTime));

    return results.map(result => ({
      ...result.appointments,
      patient: {
        ...result.patients,
        user: result.users,
      },
      doctor: {
        ...result.doctors,
        user: result.users,
      },
    }));
  }

  async getAppointmentsByDoctor(doctorId: string): Promise<AppointmentWithDetails[]> {
    const results = await db
      .select()
      .from(appointments)
      .innerJoin(patients, eq(appointments.patientId, patients.id))
      .innerJoin(doctors, eq(appointments.doctorId, doctors.id))
      .innerJoin(users, eq(patients.userId, users.id))
      .leftJoin(users as any, eq(doctors.userId, users.id))
      .where(eq(appointments.doctorId, doctorId))
      .orderBy(asc(appointments.appointmentDate), asc(appointments.appointmentTime));

    return results.map(result => ({
      ...result.appointments,
      patient: {
        ...result.patients,
        user: result.users,
      },
      doctor: {
        ...result.doctors,
        user: result.users,
      },
    }));
  }

  async getAppointment(id: string): Promise<AppointmentWithDetails | undefined> {
    const [result] = await db
      .select()
      .from(appointments)
      .innerJoin(patients, eq(appointments.patientId, patients.id))
      .innerJoin(doctors, eq(appointments.doctorId, doctors.id))
      .innerJoin(users, eq(patients.userId, users.id))
      .leftJoin(users as any, eq(doctors.userId, users.id))
      .where(eq(appointments.id, id));

    if (!result) return undefined;

    return {
      ...result.appointments,
      patient: {
        ...result.patients,
        user: result.users,
      },
      doctor: {
        ...result.doctors,
        user: result.users,
      },
    };
  }

  async updateAppointmentStatus(id: string, status: string): Promise<Appointment> {
    const [appointment] = await db
      .update(appointments)
      .set({ status, updatedAt: new Date() })
      .where(eq(appointments.id, id))
      .returning();
    return appointment;
  }

  // Availability operations
  async createAvailability(availabilityData: InsertAvailability): Promise<Availability> {
    const [newAvailability] = await db.insert(availability).values(availabilityData).returning();
    return newAvailability;
  }

  async getDoctorAvailability(doctorId: string): Promise<Availability[]> {
    return await db
      .select()
      .from(availability)
      .where(and(eq(availability.doctorId, doctorId), eq(availability.isActive, true)))
      .orderBy(asc(availability.dayOfWeek), asc(availability.startTime));
  }

  async updateAvailability(id: string, updates: Partial<InsertAvailability>): Promise<Availability> {
    const [updatedAvailability] = await db
      .update(availability)
      .set(updates)
      .where(eq(availability.id, id))
      .returning();
    return updatedAvailability;
  }

  // Review operations
  async createReview(review: InsertReview): Promise<Review> {
    const [newReview] = await db.insert(reviews).values(review).returning();
    return newReview;
  }

  async getDoctorReviews(doctorId: string): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.doctorId, doctorId))
      .orderBy(desc(reviews.createdAt));
  }
}

export const storage = new DatabaseStorage();
