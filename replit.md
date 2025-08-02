# SmartRoadTrip - AI-Powered Travel Itinerary Generator

## Overview

SmartRoadTrip is a full-stack web application that leverages Google's Gemini AI to generate personalized road trip itineraries. The application allows users to input their travel preferences (starting location, budget, interests, etc.) and receive detailed day-by-day travel plans complete with restaurants, activities, accommodations, and route information. The platform includes a freemium model with payment tiers and PDF export functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing
- **UI Components**: Comprehensive component library built on Radix UI primitives with shadcn/ui styling
- **Styling**: Tailwind CSS with CSS variables for theming support
- **State Management**: TanStack Query for server state management
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with structured error handling
- **Data Validation**: Zod schemas for request/response validation
- **Session Management**: Basic session handling for payment tracking

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Design**: Normalized schema with separate tables for users and itineraries
- **Data Types**: JSONB for storing complex itinerary data and user interests
- **Fallback Storage**: In-memory storage implementation for development/testing

### AI Integration
- **AI Provider**: Google Gemini API for itinerary generation
- **Prompt Engineering**: Structured prompts that generate JSON-formatted travel itineraries
- **Response Processing**: Type-safe parsing of AI responses with fallback error handling

### Payment System
- **Model**: Three-tier pricing (Basic ₹49, Premium ₹99, Luxury ₹149)
- **Processing**: Simulated payment flow with status tracking
- **Access Control**: Feature access based on payment tier completion

### PDF Generation
- **Approach**: Text-based PDF generation using basic formatting
- **Content**: Multi-page itineraries with trip details, daily plans, and route information
- **Delivery**: Direct download through browser with proper MIME types

### Development Tooling
- **Build System**: Vite with React plugin and runtime error overlay
- **Database Management**: Drizzle Kit for schema migrations and database operations
- **Type Safety**: Comprehensive TypeScript configuration with strict mode
- **Code Quality**: ESLint integration with modern JavaScript standards

## External Dependencies

- **Google Gemini API**: Primary AI service for generating travel itineraries
- **Neon Database**: Serverless PostgreSQL hosting (via @neondatabase/serverless)
- **Radix UI**: Headless UI component primitives for accessible interface elements
- **TanStack Query**: Server state synchronization and caching
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Drizzle ORM**: Type-safe database ORM with PostgreSQL dialect
- **Zod**: Schema validation for runtime type checking
- **React Hook Form**: Form state management with validation
- **Wouter**: Lightweight client-side routing
- **Lucide React**: Icon library for UI elements