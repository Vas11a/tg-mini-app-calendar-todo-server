import { prisma } from "../config/prisma.js";

export async function getUsers() {
  return prisma.user.findMany({
    orderBy: { id: "asc" },
  });
}

export async function getUserById(id: number) {
  return prisma.user.findUnique({
    where: { id },
  });
}

export async function createUser(name: string) {
  return prisma.user.create({
    data: { name },
  });
}
