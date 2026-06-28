import { Types } from 'mongoose';
import { Project, Task } from '../models';
import { IProject } from '../models/projectModel';
import { ServiceError } from '../utils/serviceResult';

interface PaginationMeta {
    page     : number;
    lastPage : number;
    limit    : number;
    total    : number;
}

export interface CreateProjectDto {
    title       : string;
    description : string;
    status?     : string;
}

export const create = async (
    userId: string,
    data: CreateProjectDto,
): Promise<IProject | ServiceError> => {
    const project = await Project.create({ ...data, userId });
    return project;
};

export const getAll = async (
    userId: string,
    page      = 1,
    limit     = 10,
    sortBy    = 'createdAt',
    sortOrder = 'desc',
): Promise<{ data: IProject[]; pagination: PaginationMeta } | ServiceError> => {
    const safeLimit  = Math.min(Math.max(1, limit), 50);
    const safePage   = Math.max(1, page);
    const skip       = (safePage - 1) * safeLimit;
    const sortDir    = sortOrder === 'asc' ? 1 : -1;

    const [data, total] = await Promise.all([
        Project.find({ userId }).sort({ [sortBy]: sortDir }).skip(skip).limit(safeLimit),
        Project.countDocuments({ userId }),
    ]);

    const lastPage = Math.ceil(total / safeLimit) || 1;
    return { data, pagination: { page: safePage, lastPage, limit: safeLimit, total } };
};

export const getById = async (
    userId: string,
    projectId: string,
): Promise<IProject | ServiceError> => {
    if (!Types.ObjectId.isValid(projectId)) return { error: 'notFound', key: 'Project not found' };

    const project = await Project.findById(projectId);
    if (!project)                       return { error: 'notFound',  key: 'Project not found' };
    if (!project.userId.equals(userId)) return { error: 'forbidden', key: 'Access denied' };

    return project;
};

export const update = async (
    userId: string,
    projectId: string,
    data: Partial<CreateProjectDto>,
): Promise<IProject | ServiceError> => {
    const existing = await getById(userId, projectId);
    if ('error' in existing) return existing;

    const updated = await Project.findByIdAndUpdate(projectId, data, { new: true });
    if (!updated) return { error: 'notFound', key: 'Project not found' };
    return updated;
};

export const remove = async (
    userId: string,
    projectId: string,
): Promise<{ deleted: true } | ServiceError> => {
    const existing = await getById(userId, projectId);
    if ('error' in existing) return existing;

    await Task.deleteMany({ projectId });
    await Project.deleteOne({ _id: projectId });
    return { deleted: true };
};
