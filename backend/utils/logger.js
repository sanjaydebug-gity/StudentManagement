import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import winston from "winston";

const logDirectory = join(dirname(fileURLToPath(import.meta.url)), "..", "logs");
mkdirSync(logDirectory, { recursive: true });

const logger = winston.createLogger({
    level: process.env.LOG_LEVEL || "info",
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json()
    ),
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({
            filename: join(logDirectory, "error.log"),
            level: "error"
        }),
        new winston.transports.File({
            filename: join(logDirectory, "activity.log")
        })
    ]
});

export default logger;
