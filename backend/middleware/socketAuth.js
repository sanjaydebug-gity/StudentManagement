import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return next(new Error("Authentication is not configured"));
    }

    let token;
    try {
        const cookieHeader = socket.handshake.headers.cookie || "";
        const tokenCookie = cookieHeader
            .split(";")
            .map((cookie) => cookie.trim())
            .find((cookie) => cookie.startsWith("token="));
        token = tokenCookie ? decodeURIComponent(tokenCookie.slice("token=".length)) : null;
    } catch {
        return next(new Error("Authentication error: Invalid authentication token"));
    }

    if (!token) {
        return next(new Error("Authentication error: Token not found"));
    }

    try {
        socket.data.user = jwt.verify(token, secret);
        return next();
    } catch {
        return next(new Error("Authentication error: Invalid or expired token"));
    }
};

export default socketAuth;
