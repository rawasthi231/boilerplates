import * as userRepository from '../repositories/user.repository';
import bcrypt from 'bcrypt';

export async function getAllUsers() {
  return userRepository.findAll();
}

export async function getUserById(id: string) {
  return userRepository.findById(id);
}

export async function createUser(data: { email: string; password: string; name?: string }) {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  return userRepository.create({ ...data, password: hashedPassword });
}

export async function softDeleteUser(id: string) {
  return userRepository.softDelete(id);
} 