import { Types, FilterQuery } from 'mongoose';
import { Task, Project } from '../models';
import { ITask } from '../models/taskModel';
import { ServiceError } from '../utils/serviceResult';

interface PaginationMeta {
    page     : number;
    lastPage : number;
    limit    : number;
    total    : number;
}

export interface CreateTaskDto {
    title       : string;
    description : string;
    status?     : string;
    priority?   : string;
    dueDate?    : string;
}

export interface ListTaskOptions {
    page?      : number;
    limit?     : number;
    status?    : string;
    priority?  : string;
    sortBy?    : string;
    sortOrder? : string;
}

const ensureProjectOwnership = async (
    userId: string,
    projectId: string,
): Promise<true | ServiceError> => {
    if (!Types.ObjectId.isValid(projectId)) return { error: 'notFound', key: 'Project not found' };

    const owned = await Project.exists({ _id: projectId, userId });
    if (!owned) return { error: 'notFound', key: 'Project not found' };

    return true;
};

export const create = async (
    userId: string,
    projectId: string,
    data: CreateTaskDto,
): Promise<ITask | ServiceError> => {
    const ownership = await ensureProjectOwnership(userId, projectId);
    if (ownership !== true) return ownership;

    const task = await Task.create({ ...data, projectId, userId });
    return task;
};

export const getAll = async (
    userId: string,
    projectId: string,
    options: ListTaskOptions,
): Promise<{ data: ITask[]; pagination: PaginationMeta } | ServiceError> => {
    const ownership = await ensureProjectOwnership(userId, projectId);
    if (ownership !== true) return ownership;

    const { status, priority, sortBy, sortOrder } = options;
    const page      = Math.max(1, options.page  || 1);
    const limit     = Math.min(Math.max(1, options.limit || 10), 50);
    const skip      = (page - 1) * limit;
    const sortField = sortBy || 'createdAt';
    const sortDir   = sortOrder === 'asc' ? 1 : -1;

    const filter: FilterQuery<ITask> = { projectId };
    if (status)   filter.status   = status;
    if (priority) filter.priority = priority;

    const [data, total] = await Promise.all([
        Task.find(filter).sort({ [sortField]: sortDir }).skip(skip).limit(limit),
        Task.countDocuments(filter),
    ]);

    const lastPage = Math.ceil(total / limit) || 1;
    return { data, pagination: { page, lastPage, limit, total } };
};

export const getById = async (
    userId: string,
    projectId: string,
    taskId: string,
): Promise<ITask | ServiceError> => {
    const ownership = await ensureProjectOwnership(userId, projectId);
    if (ownership !== true) return ownership;

    if (!Types.ObjectId.isValid(taskId)) return { error: 'notFound', key: 'Task not found' };

    const task = await Task.findOne({ _id: taskId, projectId });
    if (!task) return { error: 'notFound', key: 'Task not found' };

    return task;
};

export const update = async (
    userId: string,
    projectId: string,
    taskId: string,
    data: Partial<CreateTaskDto>,
): Promise<ITask | ServiceError> => {
    const existing = await getById(userId, projectId, taskId);
    if ('error' in existing) return existing;

    const updated = await Task.findByIdAndUpdate(taskId, data, { new: true });
    if (!updated) return { error: 'notFound', key: 'Task not found' };
    return updated;
};

export const remove = async (
    userId: string,
    projectId: string,
    taskId: string,
): Promise<{ deleted: true } | ServiceError> => {
    const existing = await getById(userId, projectId, taskId);
    if ('error' in existing) return existing;

    await Task.deleteOne({ _id: taskId });
    return { deleted: true };
};
