import * as userService from '../../src/api/v1/services/user.service';
import * as userRepository from '../../src/api/v1/repositories/user.repository';
import bcrypt from 'bcrypt';

jest.mock('../../src/api/v1/repositories/user.repository');
jest.mock('bcrypt');

describe('userService.createUser', () => {
  it('should hash password and call repository', async () => {
    (bcrypt.hash as jest.Mock).mockResolvedValue('hashed');
    (userRepository.create as jest.Mock).mockResolvedValue({ id: '1', email: 'a@b.com', password: 'hashed' });
    const user = await userService.createUser({ email: 'a@b.com', password: 'secret' });
    expect(bcrypt.hash).toHaveBeenCalledWith('secret', 10);
    expect(userRepository.create).toHaveBeenCalledWith({ email: 'a@b.com', password: 'hashed' });
    expect(user.email).toBe('a@b.com');
  });
}); 