import { create, getById, remove } from '../services/projectService';
import { Project, Task } from '../models';

jest.mock('../models');

const userId    = '507f1f77bcf86cd799439011';
const projectId = '507f1f77bcf86cd799439012';

const mockProject = {
    _id    : projectId,
    title  : 'Test Project',
    userId : { equals: (id: string) => id === userId },
};

describe('projectService.getById', () => {
    beforeEach(() => jest.clearAllMocks());

    it('returns notFound for invalid ObjectId', async () => {
        const result = await getById(userId, 'not-valid-id');
        expect(result).toEqual({ error: 'notFound', key: 'Project not found' });
    });

    it('returns notFound when project does not exist', async () => {
        (Project.findById as jest.Mock).mockResolvedValue(null);

        const result = await getById(userId, projectId);
        expect(result).toEqual({ error: 'notFound', key: 'Project not found' });
    });

    it('returns forbidden when project belongs to different user', async () => {
        const otherProject = { ...mockProject, userId: { equals: () => false } };
        (Project.findById as jest.Mock).mockResolvedValue(otherProject);

        const result = await getById(userId, projectId);
        expect(result).toEqual({ error: 'forbidden', key: 'Access denied' });
    });

    it('returns the project when found and owned', async () => {
        (Project.findById as jest.Mock).mockResolvedValue(mockProject);

        const result = await getById(userId, projectId);
        expect(result).toBe(mockProject);
    });
});

describe('projectService.create', () => {
    beforeEach(() => jest.clearAllMocks());

    it('creates and returns a new project', async () => {
        (Project.create as jest.Mock).mockResolvedValue(mockProject);

        const result = await create(userId, { title: 'Test', description: 'Desc' });
        expect(result).toBe(mockProject);
    });
});

describe('projectService.remove', () => {
    beforeEach(() => jest.clearAllMocks());

    it('returns notFound when project does not exist', async () => {
        (Project.findById as jest.Mock).mockResolvedValue(null);

        const result = await remove(userId, projectId);
        expect(result).toEqual({ error: 'notFound', key: 'Project not found' });
    });

    it('deletes project and its tasks, returns { deleted: true }', async () => {
        (Project.findById as jest.Mock).mockResolvedValue(mockProject);
        (Task.deleteMany as jest.Mock).mockResolvedValue({ deletedCount: 1 });
        (Project.deleteOne as jest.Mock).mockResolvedValue({ deletedCount: 1 });

        const result = await remove(userId, projectId);
        expect(Task.deleteMany).toHaveBeenCalledWith({ projectId });
        expect(Project.deleteOne).toHaveBeenCalledWith({ _id: projectId });
        expect(result).toEqual({ deleted: true });
    });
});
