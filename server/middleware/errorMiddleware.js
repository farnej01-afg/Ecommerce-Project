import { errorResponse } from "../utils/apiResponse.js";

const errorHandler = (err, req, res, next) => {
  console.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Server Error!";

  return errorResponse(res, {
    statusCode,
    message,
    errors: process.env.NODE_ENV === "production" ? {} : err,
  });
};

export default errorHandler;
