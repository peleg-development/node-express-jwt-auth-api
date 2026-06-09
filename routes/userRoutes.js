import { Router } from "express";
import { getallUsers, getUserByIdPublic } from "../controllers/userController.js";
import { verifyUser } from "../middleware/authMiddleware.js";

const userRoutes = Router({ mergeParams: true });

userRoutes.get("/", verifyUser, getallUsers)

userRoutes.get("/:id", verifyUser, getUserByIdPublic);


export default userRoutes;
