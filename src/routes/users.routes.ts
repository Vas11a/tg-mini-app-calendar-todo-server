import { Router } from "express";
import * as usersController from "../controllers/http/users.controller.js";

const router = Router();

router.get("/", usersController.getUsers);
router.get("/:id", usersController.getUserById);
router.post("/", usersController.createUser);

export default router;
