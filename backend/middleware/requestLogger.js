import logger from "../utils/logger.js";

const requestLogger = (req, res, next) => {
    const startedAt = Date.now();

    res.on("finish", () => {
        logger.info("HTTP request", {
            method: req.method,
            path: req.path,
            statusCode: res.statusCode,
            durationMs: Date.now() - startedAt
        });
    });

    next();
};

export default requestLogger;
