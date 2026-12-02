export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error.type === "entity.parse.failed")
    return res.status(400).json({ error: { message: "Invalid JSON body" } });
  if (
    error.name === "ValidationError" ||
    error.name === "CastError" ||
    error.status === 400
  ) {
    return res.status(400).json({ error: { message: error.message } });
  }
  if (error.status === 413)
    return res
      .status(413)
      .json({ error: { message: "Request body is too large" } });
  res.status(500).json({ error: { message: "Internal server error" } });
}
