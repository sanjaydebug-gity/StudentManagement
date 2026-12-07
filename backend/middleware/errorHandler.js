
const errorHandler = (err, req, res, next) => {
    console.error(err);

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal server error";

    if (err.name === "MulterError") {
        statusCode = 400;
        if (err.code === "LIMIT_FILE_SIZE") {
            message = "Image must be 5 MB or smaller";
        } else if (err.code === "LIMIT_UNEXPECTED_FILE") {
            message = "Unexpected file field. Use 'image', 'file', or 'File' (max 1 image)";
        }
    } else if (err.code === 11000) {
        statusCode = 409;
        message = "A student with this email already exists";
    } else if (err.name === "ValidationError") {
        statusCode = 400;
    } else if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid student ID";
    }

    res.status(statusCode).json({
        message,
        success: false
    });
};

export default errorHandler;
