import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import {
  insertDeviceSchema,
  insertCloudResourceSchema,
  insertServerSchema,
  insertBuildingSchema,
  insertTransportationSchema,
  insertEmissionSchema,
  insertSustainabilityTargetSchema,
} from "@shared/schema";
import multer from "multer";
import csv from "csv-parser";
import { Readable } from "stream";

// Configure multer for CSV file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== 'text/csv' && !file.originalname.endsWith('.csv')) {
      return cb(new Error('Only CSV files are allowed'));
    }
    cb(null, true);
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Device endpoints
  app.get('/api/devices', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }
      
      const devices = await storage.getDevicesByOrganization(user.organizationId);
      res.json(devices);
    } catch (error) {
      console.error("Error fetching devices:", error);
      res.status(500).json({ message: "Failed to fetch devices" });
    }
  });

  app.post('/api/devices', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }

      const deviceData = insertDeviceSchema.parse({
        ...req.body,
        organizationId: user.organizationId,
      });

      const device = await storage.createDevice(deviceData);
      res.status(201).json(device);
    } catch (error) {
      console.error("Error creating device:", error);
      res.status(500).json({ message: "Failed to create device" });
    }
  });

  app.put('/api/devices/:id', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const deviceData = insertDeviceSchema.partial().parse(req.body);
      const device = await storage.updateDevice(id, deviceData);
      res.json(device);
    } catch (error) {
      console.error("Error updating device:", error);
      res.status(500).json({ message: "Failed to update device" });
    }
  });

  app.delete('/api/devices/:id', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      await storage.deleteDevice(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting device:", error);
      res.status(500).json({ message: "Failed to delete device" });
    }
  });

  // Cloud resource endpoints
  app.get('/api/cloud-resources', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }
      
      const resources = await storage.getCloudResourcesByOrganization(user.organizationId);
      res.json(resources);
    } catch (error) {
      console.error("Error fetching cloud resources:", error);
      res.status(500).json({ message: "Failed to fetch cloud resources" });
    }
  });

  app.post('/api/cloud-resources', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }

      const resourceData = insertCloudResourceSchema.parse({
        ...req.body,
        organizationId: user.organizationId,
      });

      const resource = await storage.createCloudResource(resourceData);
      res.status(201).json(resource);
    } catch (error) {
      console.error("Error creating cloud resource:", error);
      res.status(500).json({ message: "Failed to create cloud resource" });
    }
  });

  // Server endpoints
  app.get('/api/servers', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }
      
      const servers = await storage.getServersByOrganization(user.organizationId);
      res.json(servers);
    } catch (error) {
      console.error("Error fetching servers:", error);
      res.status(500).json({ message: "Failed to fetch servers" });
    }
  });

  app.post('/api/servers', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }

      const serverData = insertServerSchema.parse({
        ...req.body,
        organizationId: user.organizationId,
      });

      const server = await storage.createServer(serverData);
      res.status(201).json(server);
    } catch (error) {
      console.error("Error creating server:", error);
      res.status(500).json({ message: "Failed to create server" });
    }
  });

  // Building endpoints
  app.get('/api/buildings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }
      
      const buildings = await storage.getBuildingsByOrganization(user.organizationId);
      res.json(buildings);
    } catch (error) {
      console.error("Error fetching buildings:", error);
      res.status(500).json({ message: "Failed to fetch buildings" });
    }
  });

  app.post('/api/buildings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }

      const buildingData = insertBuildingSchema.parse({
        ...req.body,
        organizationId: user.organizationId,
      });

      const building = await storage.createBuilding(buildingData);
      res.status(201).json(building);
    } catch (error) {
      console.error("Error creating building:", error);
      res.status(500).json({ message: "Failed to create building" });
    }
  });

  // Transportation endpoints
  app.get('/api/transportation', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }
      
      const transportation = await storage.getTransportationByOrganization(user.organizationId);
      res.json(transportation);
    } catch (error) {
      console.error("Error fetching transportation:", error);
      res.status(500).json({ message: "Failed to fetch transportation" });
    }
  });

  app.post('/api/transportation', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }

      const transportData = insertTransportationSchema.parse({
        ...req.body,
        organizationId: user.organizationId,
        userId: userId,
      });

      const transport = await storage.createTransportation(transportData);
      res.status(201).json(transport);
    } catch (error) {
      console.error("Error creating transportation:", error);
      res.status(500).json({ message: "Failed to create transportation" });
    }
  });

  // Emissions endpoints
  app.get('/api/emissions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }
      
      const emissions = await storage.getEmissionsByOrganization(user.organizationId);
      res.json(emissions);
    } catch (error) {
      console.error("Error fetching emissions:", error);
      res.status(500).json({ message: "Failed to fetch emissions" });
    }
  });

  app.get('/api/emissions/trend', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }
      
      const months = parseInt(req.query.months as string) || 12;
      const trend = await storage.getEmissionsTrend(user.organizationId, months);
      res.json(trend);
    } catch (error) {
      console.error("Error fetching emissions trend:", error);
      res.status(500).json({ message: "Failed to fetch emissions trend" });
    }
  });

  // Dashboard metrics endpoint
  app.get('/api/dashboard/metrics', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }
      
      const metrics = await storage.getDashboardMetrics(user.organizationId);
      res.json(metrics);
    } catch (error) {
      console.error("Error fetching dashboard metrics:", error);
      res.status(500).json({ message: "Failed to fetch dashboard metrics" });
    }
  });

  // CSV upload endpoint
  app.post('/api/upload/csv', isAuthenticated, upload.single('file'), async (req: any, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user?.organizationId) {
        return res.status(400).json({ message: "User not associated with organization" });
      }

      const { type } = req.body; // devices, transportation, etc.
      const results: any[] = [];

      // Parse CSV
      const stream = Readable.from(req.file.buffer);
      
      await new Promise((resolve, reject) => {
        stream
          .pipe(csv())
          .on('data', (data) => results.push(data))
          .on('end', resolve)
          .on('error', reject);
      });

      let processedCount = 0;
      
      // Process based on type
      switch (type) {
        case 'devices':
          for (const row of results) {
            try {
              const deviceData = insertDeviceSchema.parse({
                organizationId: user.organizationId,
                name: row.name,
                type: row.type,
                serialNumber: row.serialNumber,
                powerConsumption: parseFloat(row.powerConsumption),
                usageHours: parseFloat(row.usageHours),
              });
              await storage.createDevice(deviceData);
              processedCount++;
            } catch (error) {
              console.error("Error processing device row:", error);
            }
          }
          break;
          
        case 'transportation':
          for (const row of results) {
            try {
              const transportData = insertTransportationSchema.parse({
                organizationId: user.organizationId,
                userId: userId,
                transportationType: row.transportationType,
                vehicleType: row.vehicleType,
                distanceMiles: parseFloat(row.distanceMiles),
                purpose: row.purpose,
                date: new Date(row.date),
              });
              await storage.createTransportation(transportData);
              processedCount++;
            } catch (error) {
              console.error("Error processing transportation row:", error);
            }
          }
          break;
          
        default:
          return res.status(400).json({ message: "Invalid upload type" });
      }

      res.json({
        message: `Successfully processed ${processedCount} out of ${results.length} records`,
        processedCount,
        totalCount: results.length,
      });
    } catch (error) {
      console.error("Error processing CSV upload:", error);
      res.status(500).json({ message: "Failed to process CSV upload" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
