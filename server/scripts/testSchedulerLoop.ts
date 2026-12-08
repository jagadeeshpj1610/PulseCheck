import { startScheduler, stopScheduler } from "../services/schedulerService";
import {pool} from "../config/dbConnection";

let isShuttingDown = false;

const shutdown = async (signal: string): Promise<void> => {
    if (isShuttingDown) return;

    isShuttingDown = true;

    console.log(`\nReceived ${signal}. Shutting down...`);

    try {
        await stopScheduler();

        await pool.end();

        console.log("Database connections closed");
        console.log("Graceful shutdown completed");

    } catch (error) {
        console.error("Shutdown failed:", error);
        process.exitCode = 1;
    }
};

process.on("SIGINT", () => {
    void shutdown("SIGINT");
});

process.on("SIGTERM", () => {
    void shutdown("SIGTERM");
});

startScheduler();