

import dotenv from "dotenv";
dotenv.config({ path: new URL("./.env", import.meta.url) });
import dns from "node:dns";
if (process.platform === "win32" && process.env.NODE_ENV !== "production") {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);
}
import app from "./app.js";
import { createServer } from "node:http";
import connectDB from "./config/db.js";
import { Server } from "socket.io";
import socketAuth from "./middleware/socketAuth.js";
import { corsOriginValidator } from "./config/cors.js";

const PORT = process.env.PORT || 5000;

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: corsOriginValidator,
        credentials: true
    }
});

io.use(socketAuth);

io.on("connection", (socket) => {

    console.log("user connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("user disconnected:", socket.id);
    });

});

const startServer = async () => {
    try {
        await connectDB();

        // Start the same HTTP server used by Socket.IO
        server.listen(PORT,"0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });

        server.on("error", (error) => {
            console.error("Server error:", error.message);
            process.exit(1);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();

export default app