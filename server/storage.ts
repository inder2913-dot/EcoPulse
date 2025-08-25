import {
  users,
  organizations,
  devices,
  cloudResources,
  servers,
  buildings,
  transportation,
  emissions,
  sustainabilityTargets,
  type User,
  type UpsertUser,
  type Organization,
  type InsertOrganization,
  type Device,
  type InsertDevice,
  type CloudResource,
  type InsertCloudResource,
  type Server,
  type InsertServer,
  type Building,
  type InsertBuilding,
  type Transportation,
  type InsertTransportation,
  type Emission,
  type InsertEmission,
  type SustainabilityTarget,
  type InsertSustainabilityTarget,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sum, avg } from "drizzle-orm";

export interface IStorage {
  // User operations - required for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Organization operations
  getOrganization(id: string): Promise<Organization | undefined>;
  createOrganization(org: InsertOrganization): Promise<Organization>;
  
  // Device operations
  getDevicesByOrganization(organizationId: string): Promise<Device[]>;
  createDevice(device: InsertDevice): Promise<Device>;
  updateDevice(id: string, device: Partial<InsertDevice>): Promise<Device>;
  deleteDevice(id: string): Promise<void>;
  
  // Cloud resource operations
  getCloudResourcesByOrganization(organizationId: string): Promise<CloudResource[]>;
  createCloudResource(resource: InsertCloudResource): Promise<CloudResource>;
  updateCloudResource(id: string, resource: Partial<InsertCloudResource>): Promise<CloudResource>;
  deleteCloudResource(id: string): Promise<void>;
  
  // Server operations
  getServersByOrganization(organizationId: string): Promise<Server[]>;
  createServer(server: InsertServer): Promise<Server>;
  updateServer(id: string, server: Partial<InsertServer>): Promise<Server>;
  deleteServer(id: string): Promise<void>;
  
  // Building operations
  getBuildingsByOrganization(organizationId: string): Promise<Building[]>;
  createBuilding(building: InsertBuilding): Promise<Building>;
  updateBuilding(id: string, building: Partial<InsertBuilding>): Promise<Building>;
  deleteBuilding(id: string): Promise<void>;
  
  // Transportation operations
  getTransportationByOrganization(organizationId: string): Promise<Transportation[]>;
  createTransportation(transport: InsertTransportation): Promise<Transportation>;
  deleteTransportation(id: string): Promise<void>;
  
  // Emissions operations
  getEmissionsByOrganization(organizationId: string): Promise<Emission[]>;
  getEmissionsByCategory(organizationId: string, category: string): Promise<Emission[]>;
  createEmission(emission: InsertEmission): Promise<Emission>;
  getEmissionsTrend(organizationId: string, months: number): Promise<any[]>;
  
  // Sustainability target operations
  getSustainabilityTargets(organizationId: string): Promise<SustainabilityTarget[]>;
  createSustainabilityTarget(target: InsertSustainabilityTarget): Promise<SustainabilityTarget>;
  
  // Dashboard metrics
  getDashboardMetrics(organizationId: string): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  // User operations - required for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    // Check if user already exists
    const existingUser = await this.getUser(userData.id as string);
    
    if (existingUser) {
      // Update existing user
      const [user] = await db
        .insert(users)
        .values(userData)
        .onConflictDoUpdate({
          target: users.id,
          set: {
            ...userData,
            updatedAt: new Date(),
          },
        })
        .returning();
      return user;
    } else {
      // Create default organization for new user
      const defaultOrg = await this.createOrganization({
        name: "Hexaware Technologies"
      });
      
      // Create new user with organization
      const [user] = await db
        .insert(users)
        .values({
          ...userData,
          organizationId: defaultOrg.id
        })
        .returning();
      return user;
    }
  }
  
  // Organization operations
  async getOrganization(id: string): Promise<Organization | undefined> {
    const [org] = await db.select().from(organizations).where(eq(organizations.id, id));
    return org;
  }
  
  async createOrganization(org: InsertOrganization): Promise<Organization> {
    const [organization] = await db.insert(organizations).values(org).returning();
    return organization;
  }
  
  // Device operations
  async getDevicesByOrganization(organizationId: string): Promise<Device[]> {
    return await db.select().from(devices)
      .where(and(eq(devices.organizationId, organizationId), eq(devices.isActive, true)))
      .orderBy(desc(devices.createdAt));
  }
  
  async createDevice(device: InsertDevice): Promise<Device> {
    const [newDevice] = await db.insert(devices).values(device).returning();
    return newDevice;
  }
  
  async updateDevice(id: string, device: Partial<InsertDevice>): Promise<Device> {
    const [updatedDevice] = await db
      .update(devices)
      .set({ ...device, updatedAt: new Date() })
      .where(eq(devices.id, id))
      .returning();
    return updatedDevice;
  }
  
  async deleteDevice(id: string): Promise<void> {
    await db.update(devices).set({ isActive: false }).where(eq(devices.id, id));
  }
  
  // Cloud resource operations
  async getCloudResourcesByOrganization(organizationId: string): Promise<CloudResource[]> {
    return await db.select().from(cloudResources)
      .where(and(eq(cloudResources.organizationId, organizationId), eq(cloudResources.isActive, true)))
      .orderBy(desc(cloudResources.createdAt));
  }
  
  async createCloudResource(resource: InsertCloudResource): Promise<CloudResource> {
    const [newResource] = await db.insert(cloudResources).values(resource).returning();
    return newResource;
  }
  
  async updateCloudResource(id: string, resource: Partial<InsertCloudResource>): Promise<CloudResource> {
    const [updatedResource] = await db
      .update(cloudResources)
      .set({ ...resource, updatedAt: new Date() })
      .where(eq(cloudResources.id, id))
      .returning();
    return updatedResource;
  }
  
  async deleteCloudResource(id: string): Promise<void> {
    await db.update(cloudResources).set({ isActive: false }).where(eq(cloudResources.id, id));
  }
  
  // Server operations
  async getServersByOrganization(organizationId: string): Promise<Server[]> {
    return await db.select().from(servers)
      .where(and(eq(servers.organizationId, organizationId), eq(servers.isActive, true)))
      .orderBy(desc(servers.createdAt));
  }
  
  async createServer(server: InsertServer): Promise<Server> {
    const [newServer] = await db.insert(servers).values(server).returning();
    return newServer;
  }
  
  async updateServer(id: string, server: Partial<InsertServer>): Promise<Server> {
    const [updatedServer] = await db
      .update(servers)
      .set({ ...server, updatedAt: new Date() })
      .where(eq(servers.id, id))
      .returning();
    return updatedServer;
  }
  
  async deleteServer(id: string): Promise<void> {
    await db.update(servers).set({ isActive: false }).where(eq(servers.id, id));
  }
  
  // Building operations
  async getBuildingsByOrganization(organizationId: string): Promise<Building[]> {
    return await db.select().from(buildings)
      .where(and(eq(buildings.organizationId, organizationId), eq(buildings.isActive, true)))
      .orderBy(desc(buildings.createdAt));
  }
  
  async createBuilding(building: InsertBuilding): Promise<Building> {
    const [newBuilding] = await db.insert(buildings).values(building).returning();
    return newBuilding;
  }
  
  async updateBuilding(id: string, building: Partial<InsertBuilding>): Promise<Building> {
    const [updatedBuilding] = await db
      .update(buildings)
      .set({ ...building, updatedAt: new Date() })
      .where(eq(buildings.id, id))
      .returning();
    return updatedBuilding;
  }
  
  async deleteBuilding(id: string): Promise<void> {
    await db.update(buildings).set({ isActive: false }).where(eq(buildings.id, id));
  }
  
  // Transportation operations
  async getTransportationByOrganization(organizationId: string): Promise<Transportation[]> {
    return await db.select().from(transportation)
      .where(eq(transportation.organizationId, organizationId))
      .orderBy(desc(transportation.date));
  }
  
  async createTransportation(transport: InsertTransportation): Promise<Transportation> {
    const [newTransport] = await db.insert(transportation).values(transport).returning();
    return newTransport;
  }
  
  async deleteTransportation(id: string): Promise<void> {
    await db.delete(transportation).where(eq(transportation.id, id));
  }
  
  // Emissions operations
  async getEmissionsByOrganization(organizationId: string): Promise<Emission[]> {
    return await db.select().from(emissions)
      .where(eq(emissions.organizationId, organizationId))
      .orderBy(desc(emissions.createdAt));
  }
  
  async getEmissionsByCategory(organizationId: string, category: string): Promise<Emission[]> {
    return await db.select().from(emissions)
      .where(and(eq(emissions.organizationId, organizationId), eq(emissions.category, category)))
      .orderBy(desc(emissions.createdAt));
  }
  
  async createEmission(emission: InsertEmission): Promise<Emission> {
    const [newEmission] = await db.insert(emissions).values(emission).returning();
    return newEmission;
  }
  
  async getEmissionsTrend(organizationId: string, months: number): Promise<any[]> {
    // This would return emissions data grouped by month for the chart
    return await db.select({
      period: emissions.period,
      totalCo2e: sum(emissions.co2eKg),
    })
    .from(emissions)
    .where(eq(emissions.organizationId, organizationId))
    .groupBy(emissions.period)
    .orderBy(emissions.period);
  }
  
  // Sustainability target operations
  async getSustainabilityTargets(organizationId: string): Promise<SustainabilityTarget[]> {
    return await db.select().from(sustainabilityTargets)
      .where(and(eq(sustainabilityTargets.organizationId, organizationId), eq(sustainabilityTargets.isActive, true)))
      .orderBy(desc(sustainabilityTargets.targetYear));
  }
  
  async createSustainabilityTarget(target: InsertSustainabilityTarget): Promise<SustainabilityTarget> {
    const [newTarget] = await db.insert(sustainabilityTargets).values(target).returning();
    return newTarget;
  }
  
  // Dashboard metrics
  async getDashboardMetrics(organizationId: string): Promise<any> {
    // This would calculate and return aggregated metrics for the dashboard
    const totalEmissions = await db.select({
      total: sum(emissions.co2eKg),
    })
    .from(emissions)
    .where(eq(emissions.organizationId, organizationId));
    
    return {
      totalCO2e: totalEmissions[0]?.total || 0,
      // Add other metrics calculations here
    };
  }
}

export const storage = new DatabaseStorage();
