import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    const cookieHeader = socket.handshake.headers.cookie || "";
    const tokenCookie = cookieHeader
        .split(";")
        .map((cookie) => cookie.trim())
        .find((cookie) => cookie.startsWith("token="));
    const cookieToken = tokenCookie?.slice("token=".length);
    const authToken = socket.handshake.auth?.token;
    const token = authToken || cookieToken;

    if (!token) {
        return next(new Error("Authentication error: Token not found"));
    }

    try {
        socket.data.user = jwt.verify(token, process.env.JWT_SECRET);
        return next();
    } catch {
        return next(new Error("Authentication error: Invalid or expired token"));
    }
};

export default socketAuth;