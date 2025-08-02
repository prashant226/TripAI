import { type User, type InsertUser, type Itinerary, type InsertItinerary } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createItinerary(itinerary: InsertItinerary): Promise<Itinerary>;
  getItinerary(id: string): Promise<Itinerary | undefined>;
  updateItineraryPayment(id: string, paymentStatus: string, paymentPlan: string): Promise<Itinerary | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private itineraries: Map<string, Itinerary>;

  constructor() {
    this.users = new Map();
    this.itineraries = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createItinerary(insertItinerary: InsertItinerary): Promise<Itinerary> {
    const id = randomUUID();
    const itinerary: Itinerary = {
      ...insertItinerary,
      id,
      paymentStatus: "pending" as const,
      paymentPlan: null,
      createdAt: new Date(),
    };
    this.itineraries.set(id, itinerary);
    return itinerary;
  }

  async getItinerary(id: string): Promise<Itinerary | undefined> {
    return this.itineraries.get(id);
  }

  async updateItineraryPayment(id: string, paymentStatus: string, paymentPlan: string): Promise<Itinerary | undefined> {
    const itinerary = this.itineraries.get(id);
    if (!itinerary) return undefined;
    
    const updated = {
      ...itinerary,
      paymentStatus: paymentStatus as "pending" | "completed",
      paymentPlan: paymentPlan as "basic" | "premium" | "luxury",
    };
    this.itineraries.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
