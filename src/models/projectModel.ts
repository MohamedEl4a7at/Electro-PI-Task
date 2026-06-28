import mongoose, { Document, Schema, Types } from 'mongoose';
import { PROJECT_STATUS, ProjectStatus } from './enums';

export interface IProject extends Document {
    title       : string;
    description : string;
    status      : ProjectStatus;
    userId      : Types.ObjectId;
}

const projectSchema = new Schema<IProject>(
    {
        title       : { type: String, required: true, trim: true },
        description : { type: String, required: true, trim: true },
        status      : { type: String, enum: PROJECT_STATUS, default: 'active' },
        userId      : { type: Schema.Types.ObjectId, ref: 'User', required: true },
    },
    { timestamps: true, versionKey: false },
);

projectSchema.index({ userId: 1 });
projectSchema.index({ userId: 1, status: 1 });

export default mongoose.model<IProject>('Project', projectSchema);
