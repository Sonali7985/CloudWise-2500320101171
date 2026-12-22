export const SYSTEM_CONFIG = {
  targetUtilisation: 0.7,
  minInstances: 1,
  scaleUpDelayHours: 1,
  hoursInMonth: 720,
  storagePerGbMonth: 2,
  dataTransferOutPerGb: 5,
  iaas: {
    small: { label: "VM Small (2 vCPU, 4 GB)", pricePerHour: 4, capacityRps: 100 },
    medium: { label: "VM Medium (4 vCPU, 8 GB)", pricePerHour: 8, capacityRps: 200 },
    large: { label: "VM Large (8 vCPU, 16 GB)", pricePerHour: 16, capacityRps: 400 },
    reservedDiscount: 0.4,
  },
  paas: {
    pricePerHour: 6,
    capacityRps: 150,
  },
  saas: {
    pricePerUserMonth: 150,
  },
  onPremise: {
    oneTimeCost: 240000,
    amortiseMonths: 36,
    monthlyPowerUpkeep: 3000,
    capacityRps: 400,
  },
};

export const PRESETS = {
  collegeErp: Array.from({ length: 24 }, (_, h) =>
    h >= 8 && h <= 17 ? 240 : h >= 18 && h <= 21 ? 120 : 25
  ),
  foodDelivery: Array.from({ length: 24 }, (_, h) =>
    (h >= 12 && h <= 14) || (h >= 19 && h <= 22) ? 320 : h >= 8 && h <= 23 ? 110 : 30
  ),
};
// ```[cite: 1]

// #### 2. `lib/db.js`
// ```javascript
import { Pool } from "pg";

const globalForPg = globalThis;

export const pool =
  globalForPg.pgPool ||
  new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL?.includes("localhost")
      ? false
      : { rejectUnauthorized: false },
  });

if (process.env.NODE_ENV !== "production") {
  globalForPg.pgPool = pool;
}
