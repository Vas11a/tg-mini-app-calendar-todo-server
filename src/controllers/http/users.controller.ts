import { Request, Response } from "express";
import * as usersService from "../../services/users.service.js";

export async function getUsers(_req: Request, res: Response) {
  const users = await usersService.getUsers();
  res.json(users);
}

export async function getUserById(req: Request, res: Response) {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid user id" });
  }

  const user = await usersService.getUserById(id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
}

export async function createUser(req: Request, res: Response) {
  const { name } = req.body;

  if (!name || typeof name !== "string") {
    return res.status(400).json({ error: "Name is required" });
  }

  const user = await usersService.createUser(name);
  res.status(201).json(user);
}
