import { errorHandler } from "../utils/responseHandler.js";

export const allowRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return errorHandler(res, 401, "Unauthorized");
        }

        if (!roles.includes(req.user.role)) {
            return errorHandler(res, 403, "Access denied");
        }

        next();
    };
};