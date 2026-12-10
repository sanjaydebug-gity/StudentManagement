const defaultOrigins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173"
];

const normalizeOrigin = (value) => value.trim().replace(/\/+$/, "");

export const getAllowedOrigins = () => {
    const envOrigins = (process.env.CLIENT_URL || "")
        .split(",")
        .map(normalizeOrigin)
        .filter(Boolean);

    return Array.from(new Set([...defaultOrigins, ...envOrigins]));
};

export const corsOriginValidator = (origin, callback) => {
    if (!origin) {
        return callback(null, true);
    }

    const normalizedOrigin = normalizeOrigin(origin);
    if (getAllowedOrigins().includes(normalizedOrigin)) {
        return callback(null, true);
    }

    return callback(new Error("Not allowed by CORS"));
};
