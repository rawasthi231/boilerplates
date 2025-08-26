import prisma from '../../../config/db';

export async function findAll() {
  return prisma.user.findMany({ where: { deletedAt: null }, select: { id: true, email: true, name: true, role: true, createdAt: true } });
}

export async function findById(id: string) {
  return prisma.user.findFirst({ where: { id, deletedAt: null }, select: { id: true, email: true, name: true, role: true, createdAt: true } });
}

export async function create(data: { email: string; password: string; name?: string }) {
  return prisma.user.create({ data });
}

export async function softDelete(id: string) {
  return prisma.user.update({ where: { id }, data: { deletedAt: new Date() } });
} 