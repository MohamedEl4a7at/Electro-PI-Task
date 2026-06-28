import jwt from 'jsonwebtoken';
import { User } from '../models';
import { IUser } from '../models/userModel';
import { ServiceError } from '../utils/serviceResult';

export interface RegisterDto {
    name     : string;
    email    : string;
    password : string;
}

export interface LoginDto {
    email    : string;
    password : string;
}

const generateToken = (user: IUser): string => {
    return jwt.sign(
        { sub: user._id.toString() },
        process.env.JWT_SECRET!,
        { expiresIn: (process.env.JWT_EXPIRES_IN || '10d') as jwt.SignOptions['expiresIn'] },
    );
};

export const register = async (
    data: RegisterDto,
): Promise<{ user: IUser; token: string } | ServiceError> => {
    const exists = await User.findOne({ email: data.email });
    if (exists) return { error: 'conflict', key: 'Email already registered' };

    const user  = await User.create(data);
    const token = generateToken(user);
    return { user, token };
};

export const login = async (
    data: LoginDto,
): Promise<{ user: IUser; token: string } | ServiceError> => {
    const user = await User.findOne({ email: data.email });
    if (!user) return { error: 'unauthorized', key: 'Invalid email or password' };

    const isMatch = await user.comparePassword(data.password);
    if (!isMatch) return { error: 'unauthorized', key: 'Invalid email or password' };

    const token = generateToken(user);
    return { user, token };
};
