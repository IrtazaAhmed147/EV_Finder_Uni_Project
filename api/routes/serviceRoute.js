import express from 'express'
import { verifyToken } from '../middleware/verifyToken.js'
import { createService, deleteService, getMyServices, getNearbyServices, getServiceById, updateService } from '../controllers/serviceController.js';
import { allowRoles } from '../middleware/roleMiddleware.js';

const serviceRouter = express.Router()


serviceRouter.post("/create", verifyToken, allowRoles("provider"),  createService); 
serviceRouter.get("/myservices", verifyToken, getMyServices);
serviceRouter.get("/nearby", verifyToken, getNearbyServices);
serviceRouter.get("/:id", verifyToken, getServiceById);
serviceRouter.put("/:id", verifyToken, allowRoles("provider"), updateService);
serviceRouter.delete("/:id", verifyToken, allowRoles("provider"), deleteService);
 

export { serviceRouter }
