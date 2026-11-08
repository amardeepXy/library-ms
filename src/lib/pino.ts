import path from "node:path";
import pino from "pino";

export const logFilePath = path.join(__dirname, "../../", "logs", "applog.log")

export const logger = pino({
    timestamp: pino.stdTimeFunctions.isoTime,
   level: "info",
}, pino.destination({dest: logFilePath, sync: true}));