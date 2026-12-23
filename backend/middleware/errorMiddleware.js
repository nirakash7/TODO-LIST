
const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // Handle Mongoose validation errors
    if (err.name === "ValidationError") {
        statusCode = 400;

        message = Object.values(err.errors)
            .map(error => error.message)
            .join(", ");
    }

    // Handle invalid MongoDB IDs
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid task ID";
    }

    // Handle invalid JSON
    if (err instanceof SyntaxError && err.status === 400) {
        statusCode = 400;
        message = "Invalid JSON format";
    }

    // Hide internal server error details
    if (statusCode >= 500) {
        message = "Internal Server Error";
        console.error(err);
    }

    res.status(statusCode).json({
        success: false,
        message: message
    });
};

module.exports = errorHandler;
