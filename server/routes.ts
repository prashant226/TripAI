import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateItinerary, type TripInputs, type GeneratedItinerary } from "./services/gemini";
import { generatePDF, createPDFBuffer } from "./services/pdfGenerator";
import { insertItinerarySchema } from "@shared/schema";
import { z } from "zod";

const tripInputsSchema = z.object({
  startingLocation: z.string().min(1),
  budget: z.enum(["low", "medium", "high"]),
  interests: z.array(z.string()).min(1),
  explorationRange: z.string(),
  numberOfPeople: z.string(),
  numberOfDays: z.string(),
  dailyTravelHours: z.string(),
});

const paymentSchema = z.object({
  plan: z.enum(["basic", "premium", "luxury"]),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Generate itinerary endpoint
  app.post("/api/generate-itinerary", async (req, res) => {
    try {
      const validatedInputs = tripInputsSchema.parse(req.body);
      
      // Generate itinerary using Gemini
      const generatedItinerary = await generateItinerary(validatedInputs);
      
      // Store in database
      const itinerary = await storage.createItinerary({
        startingLocation: validatedInputs.startingLocation,
        budget: validatedInputs.budget,
        interests: validatedInputs.interests,
        explorationRange: validatedInputs.explorationRange,
        numberOfPeople: validatedInputs.numberOfPeople,
        numberOfDays: validatedInputs.numberOfDays,
        dailyTravelHours: validatedInputs.dailyTravelHours,
        generatedItinerary: generatedItinerary,
        paymentStatus: "pending",
        paymentPlan: null,
      });

      res.json({
        id: itinerary.id,
        itinerary: generatedItinerary,
        paymentStatus: itinerary.paymentStatus,
      });
    } catch (error) {
      console.error("Error generating itinerary:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to generate itinerary" 
      });
    }
  });

  // Process payment endpoint
  app.post("/api/process-payment/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { plan } = paymentSchema.parse(req.body);
      
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update payment status
      const updatedItinerary = await storage.updateItineraryPayment(id, "completed", plan);
      
      if (!updatedItinerary) {
        return res.status(404).json({ message: "Itinerary not found" });
      }

      res.json({
        success: true,
        paymentStatus: updatedItinerary.paymentStatus,
        plan: updatedItinerary.paymentPlan,
      });
    } catch (error) {
      console.error("Error processing payment:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Payment processing failed" 
      });
    }
  });

  // Download PDF endpoint
  app.get("/api/download-pdf/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const itinerary = await storage.getItinerary(id);
      
      if (!itinerary) {
        return res.status(404).json({ message: "Itinerary not found" });
      }

      if (itinerary.paymentStatus !== "completed") {
        return res.status(403).json({ message: "Payment required to download PDF" });
      }

      // Generate PDF content
      const pdfContent = generatePDF(itinerary.generatedItinerary as GeneratedItinerary, {
        startingLocation: itinerary.startingLocation,
        budget: itinerary.budget,
        interests: itinerary.interests,
        numberOfDays: itinerary.numberOfDays,
        numberOfPeople: itinerary.numberOfPeople,
        dailyTravelHours: itinerary.dailyTravelHours,
      });

      const pdfBuffer = createPDFBuffer(pdfContent);

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="smartroadtrip-itinerary-${id}.pdf"`);
      res.send(pdfBuffer);
    } catch (error) {
      console.error("Error generating PDF:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to generate PDF" 
      });
    }
  });

  // Get itinerary by ID
  app.get("/api/itinerary/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const itinerary = await storage.getItinerary(id);
      
      if (!itinerary) {
        return res.status(404).json({ message: "Itinerary not found" });
      }

      res.json(itinerary);
    } catch (error) {
      console.error("Error fetching itinerary:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to fetch itinerary" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
