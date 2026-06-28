process.env.JWT_SECRET     = 'test-secret';
process.env.JWT_EXPIRES_IN = '1d';

import { register, login } from '../services/authService';
import { User } from '../models';

jest.mock('../models');

const mockUser = {
    _id            : '507f1f77bcf86cd799439011',
    name           : 'Test User',
    email          : 'test@test.com',
    role           : 'member',
    comparePassword: jest.fn(),
    toString       : () => '507f1f77bcf86cd799439011',
};

describe('authService.register', () => {
    beforeEach(() => jest.clearAllMocks());

    it('returns conflict error when email already exists', async () => {
        (User.findOne as jest.Mock).mockResolvedValue(mockUser);

        const result = await register({ name: 'Test', email: 'test@test.com', password: '123456' });

        expect(result).toEqual({ error: 'conflict', key: 'Email already registered' });
    });

    it('creates and returns user with token when email is new', async () => {
        (User.findOne as jest.Mock).mockResolvedValue(null);
        (User.create as jest.Mock).mockResolvedValue(mockUser);

        const result = await register({ name: 'Test', email: 'new@test.com', password: '123456' });

        expect('error' in result).toBe(false);
        if (!('error' in result)) {
            expect(result.user).toBe(mockUser);
            expect(typeof result.token).toBe('string');
        }
    });
});

describe('authService.login', () => {
    beforeEach(() => jest.clearAllMocks());

    it('returns unauthorized when user is not found', async () => {
        (User.findOne as jest.Mock).mockResolvedValue(null);

        const result = await login({ email: 'notfound@test.com', password: '123456' });

        expect(result).toEqual({ error: 'unauthorized', key: 'Invalid email or password' });
    });

    it('returns unauthorized when password does not match', async () => {
        mockUser.comparePassword.mockResolvedValue(false);
        (User.findOne as jest.Mock).mockResolvedValue(mockUser);

        const result = await login({ email: 'test@test.com', password: 'wrongpass' });

        expect(result).toEqual({ error: 'unauthorized', key: 'Invalid email or password' });
    });

    it('returns user and token on valid credentials', async () => {
        mockUser.comparePassword.mockResolvedValue(true);
        (User.findOne as jest.Mock).mockResolvedValue(mockUser);

        const result = await login({ email: 'test@test.com', password: 'correct' });

        expect('error' in result).toBe(false);
        if (!('error' in result)) {
            expect(result.user).toBe(mockUser);
            expect(typeof result.token).toBe('string');
        }
    });
});
