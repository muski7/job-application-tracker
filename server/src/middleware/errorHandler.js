const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || "Internal Server Error";

  if (err.name === "CastError") {
    statusCode = 400;
    const value = typeof err.value === "object" ? JSON.stringify(err.value) : err.value;
    message = `Invalid ID format for field "${err.path}": ${value}`;
  } else if (err.name === "ValidationError") {
    statusCode = 400;
    const errors = err.errors ? Object.values(err.errors) : [];
    message = errors.length > 0
      ? errors.map((val) => val.message).join(", ")
      : "Validation failed";
  } else if (err.code === 11000) {
    statusCode = 409;
    message = "Duplicate field value entered";
  }

  if (statusCode === 500) {
    console.error("Unhandled Server Error:", err);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorHandler;