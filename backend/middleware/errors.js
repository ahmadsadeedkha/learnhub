function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.path}` });
}

function errorHandler(error, req, res, next) {
  console.error(error);
  if (res.headersSent) {
    return next(error);
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: Object.values(error.errors).map((item) => item.message).join(" ")
    });
  }
  if (error.name === "CastError") {
    const message = error.path === "_id" ? "The requested resource ID is invalid." : `${error.path} has an invalid value.`;
    return res.status(400).json({ message });
  }
  if (error.code === 11000) {
    if (error.keyPattern?.student && error.keyPattern?.course) {
      return res.status(409).json({ message: "You are already enrolled in this course." });
    }
    return res.status(409).json({ message: "An account with that email already exists." });
  }
  return res.status(500).json({ message: "Something went wrong. Please try again." });
}

module.exports = { notFound, errorHandler };
