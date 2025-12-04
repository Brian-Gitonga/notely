import { PrismaClient } from "@prisma/client";
import { PrismaMssql } from "@prisma/adapter-mssql";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Parse the connection string to extract config
const connectionString = process.env.DATABASE_URL || "";

// Parse SQL Server connection string
const parseConnectionString = (connStr: string) => {
  const parts = connStr.replace("sqlserver://", "").split(";");
  const hostPort = parts[0].split(":");

  const config: Record<string, string> = {};
  parts.slice(1).forEach(part => {
    const [key, value] = part.split("=");
    if (key && value) {
      config[key.toLowerCase()] = value;
    }
  });

  return {
    server: hostPort[0],
    port: parseInt(hostPort[1] || "1433"),
    database: config.database || "master",
    user: config.user || "",
    password: config.password || "",
    options: {
      encrypt: config.encrypt === "true",
      trustServerCertificate: config.trustservercertificate === "true",
    },
  };
};

const mssqlConfig = parseConnectionString(connectionString);

// Create the Prisma adapter for SQL Server
const adapter = new PrismaMssql(mssqlConfig);

// Create Prisma Client with the adapter
const prisma = new PrismaClient({ adapter });

export default prisma;

