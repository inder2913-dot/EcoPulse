# Sustainability Tracker

## Overview

HexawareTrax is a full-stack sustainability tracker that helps organizations measure, track, and visualize their carbon footprint across multiple emission sources. The application provides a comprehensive dashboard for monitoring CO₂ emissions from endpoints (laptops, desktops, mobile devices), cloud resources and servers, buildings and facilities, and transportation activities. Built with modern web technologies, it features real-time data visualization, CSV import capabilities, and sustainability insights to help organizations meet their environmental targets.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built as a Single Page Application (SPA) using React 18 with TypeScript, providing a responsive and interactive user interface. The application uses Vite as the build tool for fast development and optimized production builds. Routing is handled by Wouter, a lightweight client-side router that enables navigation between different dashboard tabs without page refreshes.

The UI framework leverages Radix UI primitives with Tailwind CSS for styling, implementing a modern design system with consistent components. Charts and data visualizations are rendered using Recharts, providing interactive graphs for emissions trends, category breakdowns, and transportation analysis. The component architecture follows a modular approach with reusable UI components in the `/components/ui` directory and feature-specific components organized by functionality.

State management is handled through React Query (TanStack Query) which manages server state, caching, and API synchronization. This eliminates the need for a separate global state management library while providing optimistic updates and background refetching capabilities.

### Backend Architecture
The backend is built with Node.js and Express, providing a REST API architecture that serves both the client application and API endpoints. The server is configured for production deployment with proper error handling, request logging, and static file serving capabilities.

Authentication is implemented using Replit's OpenID Connect (OIDC) integration with Passport.js, providing secure user sessions stored in PostgreSQL. The authentication middleware protects all API routes and automatically handles user registration and profile management.

The API follows RESTful conventions with clear endpoint structures for each resource type (devices, cloud resources, servers, buildings, transportation, emissions). Request validation is handled using Zod schemas that are shared between frontend and backend, ensuring type safety across the full stack.

### Data Storage Solutions
PostgreSQL serves as the primary database, chosen for its reliability, ACID compliance, and excellent support for complex queries needed for emissions aggregation and reporting. The database connection is handled through Neon's serverless PostgreSQL offering, providing automatic scaling and connection pooling.

Drizzle ORM provides type-safe database operations with automatic TypeScript inference from the schema definitions. The schema design supports multi-tenancy through organization-based data isolation, with proper foreign key relationships between users, organizations, and their associated resources.

Database migrations are managed through Drizzle Kit, enabling version-controlled schema changes and seamless deployments. The schema includes comprehensive tables for tracking all emission sources: devices, cloud resources, servers, buildings, transportation, and calculated emissions with proper indexing for performance.

### Authentication and Authorization
User authentication is implemented using Replit's OIDC provider, which handles user registration, login, and profile management. Sessions are stored server-side in PostgreSQL using connect-pg-simple for secure session persistence across server restarts.

The authorization model is organization-based, where users belong to organizations and can only access data within their organization scope. All API endpoints include authentication middleware that verifies user sessions and injects user context for data filtering.

JWT tokens are not used; instead, the application relies on secure HTTP-only session cookies that are automatically managed by the browser and validated server-side on each request.

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with automatic scaling and connection pooling
- **PostgreSQL**: Primary data storage for all application data including user profiles, organizational data, and emissions tracking

### Authentication Services
- **Replit OIDC**: Primary authentication provider handling user registration, login, and profile management
- **OpenID Connect**: Standard protocol for secure authentication integration

### Frontend Libraries
- **React Query**: Server state management and API caching
- **Radix UI**: Unstyled, accessible UI component primitives
- **Recharts**: Chart library for data visualization and emissions trend analysis
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **React Hook Form**: Form validation and submission handling
- **Zod**: Runtime type validation and schema definition

### Backend Libraries
- **Express.js**: Web application framework for Node.js
- **Drizzle ORM**: Type-safe database operations with PostgreSQL
- **Passport.js**: Authentication middleware for OIDC integration
- **Multer**: File upload handling for CSV import functionality
- **CSV Parser**: Processing uploaded CSV files for bulk data import

### Development Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Backend bundling for production deployments
- **Drizzle Kit**: Database migration and schema management