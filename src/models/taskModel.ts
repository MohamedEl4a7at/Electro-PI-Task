import mongoose, { Document, Schema, Types } from 'mongoose';
import { TASK_STATUS, TASK_PRIORITY, TaskStatus, TaskPriority } from './enums';

export interface ITask extends Document {
    title       : string;
    description : string;
    status      : TaskStatus;
    priority    : TaskPriority;
    dueDate?    : Date;
    projectId   : Types.ObjectId;
    userId      : Types.ObjectId;
}

const taskSchema = new Schema<ITask>(
    {
        title       : { type: String, required: true, trim: true },
        description : { type: String, required: true, trim: true },
        status      : { type: String, enum: TASK_STATUS, default: 'pending' },
        priority    : { type: String, enum: TASK_PRIORITY, default: 'medium' },
        dueDate     : { type: Date, default: null },
        projectId   : { type: Schema.Types.ObjectId, ref: 'Project', required: true },
        userId      : { type: Schema.Types.ObjectId, ref: 'User', required: true },
    },
    { timestamps: true, versionKey: false },
);

taskSchema.index({ projectId: 1 });
taskSchema.index({ projectId: 1, status: 1 });
taskSchema.index({ projectId: 1, priority: 1 });

export default mongoose.model<ITask>('Task', taskSchema);
