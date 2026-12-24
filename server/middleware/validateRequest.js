import { errorResponse } from "../utils/apiResponse.js";

export const validateRequest = (schema) => {
  return function validateMiddleware(req, res, next) {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return errorResponse(res, {
        statusCode: 400,
        message: "Invalid information",
        errors: result.error.issues,
      });
    }

    req.validated = result.data;
    next();
  };
};
