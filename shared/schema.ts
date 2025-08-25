import { sql, relations } from "drizzle-orm";
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  decimal,
  boolean,
  pgEnum,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table - required for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table - required for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  organizationId: varchar("organization_id").references(() => organizations.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Organizations
export const organizations = pgTable("organizations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Device types enum
export const deviceTypeEnum = pgEnum("device_type", ["laptop", "desktop", "mobile", "tablet"]);

// Devices/Endpoints
export const devices = pgTable("devices", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  organizationId: varchar("organization_id").notNull().references(() => organizations.id),
  name: varchar("name").notNull(),
  type: deviceTypeEnum("type").notNull(),
  serialNumber: varchar("serial_number"),
  userId: varchar("user_id").references(() => users.id),
  powerConsumption: decimal("power_consumption", { precision: 8, scale: 2 }), // watts
  usageHours: decimal("usage_hours", { precision: 4, scale: 2 }), // hours per day
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Cloud providers enum
export const cloudProviderEnum = pgEnum("cloud_provider", ["aws", "azure", "gcp"]);

// Cloud Resources
export const cloudResources = pgTable("cloud_resources", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  organizationId: varchar("organization_id").notNull().references(() => organizations.id),
  provider: cloudProviderEnum("provider").notNull(),
  resourceType: varchar("resource_type").notNull(), // compute, storage, network
  instanceType: varchar("instance_type"),
  region: varchar("region"),
  computeHours: decimal("compute_hours", { precision: 10, scale: 2 }),
  storageGb: decimal("storage_gb", { precision: 10, scale: 2 }),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// On-premise servers
export const servers = pgTable("servers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  organizationId: varchar("organization_id").notNull().references(() => organizations.id),
  name: varchar("name").notNull(),
  type: varchar("type").notNull(), // web, database, application
  location: varchar("location"),
  powerConsumption: decimal("power_consumption", { precision: 8, scale: 2 }), // watts
  utilizationPercent: decimal("utilization_percent", { precision: 5, scale: 2 }),
  coolingFactor: decimal("cooling_factor", { precision: 3, scale: 2 }).default("1.30"), // PUE
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Buildings
export const buildings = pgTable("buildings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  organizationId: varchar("organization_id").notNull().references(() => organizations.id),
  name: varchar("name").notNull(),
  location: varchar("location").notNull(),
  squareFootage: integer("square_footage"),
  hvacEnergyKwh: decimal("hvac_energy_kwh", { precision: 10, scale: 2 }),
  lightingEnergyKwh: decimal("lighting_energy_kwh", { precision: 10, scale: 2 }),
  waterUsageGallons: decimal("water_usage_gallons", { precision: 10, scale: 2 }),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Transportation types enum
export const transportationTypeEnum = pgEnum("transportation_type", [
  "personal_vehicle",
  "public_transport",
  "business_flight",
  "taxi_rideshare",
]);

// Vehicle types enum
export const vehicleTypeEnum = pgEnum("vehicle_type", [
  "gasoline_car",
  "hybrid_car",
  "electric_car",
  "diesel_car",
  "bus",
  "train",
  "commercial_flight",
]);

// Transportation records
export const transportation = pgTable("transportation", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  organizationId: varchar("organization_id").notNull().references(() => organizations.id),
  userId: varchar("user_id").references(() => users.id),
  transportationType: transportationTypeEnum("transportation_type").notNull(),
  vehicleType: vehicleTypeEnum("vehicle_type").notNull(),
  distanceMiles: decimal("distance_miles", { precision: 10, scale: 2 }).notNull(),
  purpose: varchar("purpose"),
  date: timestamp("date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Emissions data
export const emissions = pgTable("emissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  organizationId: varchar("organization_id").notNull().references(() => organizations.id),
  category: varchar("category").notNull(), // endpoints, cloud, servers, buildings, transportation
  sourceId: varchar("source_id"), // references the specific device, server, building, etc.
  co2eKg: decimal("co2e_kg", { precision: 12, scale: 3 }).notNull(),
  period: varchar("period").notNull(), // YYYY-MM format
  createdAt: timestamp("created_at").defaultNow(),
});

// Sustainability targets
export const sustainabilityTargets = pgTable("sustainability_targets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  organizationId: varchar("organization_id").notNull().references(() => organizations.id),
  targetYear: integer("target_year").notNull(),
  reductionPercentage: decimal("reduction_percentage", { precision: 5, scale: 2 }).notNull(),
  baselineYear: integer("baseline_year").notNull(),
  baselineCo2eKg: decimal("baseline_co2e_kg", { precision: 12, scale: 3 }).notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const organizationsRelations = relations(organizations, ({ many }) => ({
  users: many(users),
  devices: many(devices),
  cloudResources: many(cloudResources),
  servers: many(servers),
  buildings: many(buildings),
  transportation: many(transportation),
  emissions: many(emissions),
  sustainabilityTargets: many(sustainabilityTargets),
}));

export const usersRelations = relations(users, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [users.organizationId],
    references: [organizations.id],
  }),
  devices: many(devices),
  transportation: many(transportation),
}));

export const devicesRelations = relations(devices, ({ one }) => ({
  organization: one(organizations, {
    fields: [devices.organizationId],
    references: [organizations.id],
  }),
  user: one(users, {
    fields: [devices.userId],
    references: [users.id],
  }),
}));

export const cloudResourcesRelations = relations(cloudResources, ({ one }) => ({
  organization: one(organizations, {
    fields: [cloudResources.organizationId],
    references: [organizations.id],
  }),
}));

export const serversRelations = relations(servers, ({ one }) => ({
  organization: one(organizations, {
    fields: [servers.organizationId],
    references: [organizations.id],
  }),
}));

export const buildingsRelations = relations(buildings, ({ one }) => ({
  organization: one(organizations, {
    fields: [buildings.organizationId],
    references: [organizations.id],
  }),
}));

export const transportationRelations = relations(transportation, ({ one }) => ({
  organization: one(organizations, {
    fields: [transportation.organizationId],
    references: [organizations.id],
  }),
  user: one(users, {
    fields: [transportation.userId],
    references: [users.id],
  }),
}));

export const emissionsRelations = relations(emissions, ({ one }) => ({
  organization: one(organizations, {
    fields: [emissions.organizationId],
    references: [organizations.id],
  }),
}));

export const sustainabilityTargetsRelations = relations(sustainabilityTargets, ({ one }) => ({
  organization: one(organizations, {
    fields: [sustainabilityTargets.organizationId],
    references: [organizations.id],
  }),
}));

// Insert schemas
export const insertOrganizationSchema = createInsertSchema(organizations).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertDeviceSchema = createInsertSchema(devices).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCloudResourceSchema = createInsertSchema(cloudResources).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertServerSchema = createInsertSchema(servers).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertBuildingSchema = createInsertSchema(buildings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTransportationSchema = createInsertSchema(transportation).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertEmissionSchema = createInsertSchema(emissions).omit({
  id: true,
  createdAt: true,
});

export const insertSustainabilityTargetSchema = createInsertSchema(sustainabilityTargets).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type Organization = typeof organizations.$inferSelect;
export type InsertOrganization = z.infer<typeof insertOrganizationSchema>;
export type Device = typeof devices.$inferSelect;
export type InsertDevice = z.infer<typeof insertDeviceSchema>;
export type CloudResource = typeof cloudResources.$inferSelect;
export type InsertCloudResource = z.infer<typeof insertCloudResourceSchema>;
export type Server = typeof servers.$inferSelect;
export type InsertServer = z.infer<typeof insertServerSchema>;
export type Building = typeof buildings.$inferSelect;
export type InsertBuilding = z.infer<typeof insertBuildingSchema>;
export type Transportation = typeof transportation.$inferSelect;
export type InsertTransportation = z.infer<typeof insertTransportationSchema>;
export type Emission = typeof emissions.$inferSelect;
export type InsertEmission = z.infer<typeof insertEmissionSchema>;
export type SustainabilityTarget = typeof sustainabilityTargets.$inferSelect;
export type InsertSustainabilityTarget = z.infer<typeof insertSustainabilityTargetSchema>;
