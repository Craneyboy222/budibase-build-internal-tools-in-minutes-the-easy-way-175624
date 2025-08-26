import prisma from '../lib/database';

export async function getUserById(id: number) {
  return await prisma.user.findUnique({
    where: { id },
    include: {
      roles: true,
    },
  });
}

export async function createUser(email: string, password: string, roleId: number) {
  return await prisma.user.create({
    data: {
      email,
      password,
      roles: {
        connect: { id: roleId },
      },
    },
  });
}
