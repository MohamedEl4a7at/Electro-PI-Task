import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';
import { USER_ROLE, UserRole } from './enums';

export interface IUser extends Document {
    name            : string;
    email           : string;
    password        : string;
    role            : UserRole;
    comparePassword(password: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
    {
        name     : { type: String, required: true, trim: true },
        email    : { type: String, required: true, unique: true, lowercase: true, trim: true },
        password : { type: String, required: true },
        role     : { type: String, enum: USER_ROLE, default: 'member' },
    },
    { timestamps: true, versionKey: false },
);

userSchema.pre('save', async function () {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
});

userSchema.methods.comparePassword = function (password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
};

userSchema.methods.toJSON = function () {
    const obj = this.toObject();
    obj.id    = obj._id;
    delete obj._id;
    delete obj.password;
    return obj;
};

export default mongoose.model<IUser>('User', userSchema);
