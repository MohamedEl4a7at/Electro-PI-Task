import 'dotenv/config';
import mongoose from 'mongoose';
import { User, Project, Task } from '../models';

const seed = async () => {
    await mongoose.connect(process.env.MONGODB_URL!);
    console.log('Connected');

    await User.deleteMany({});
    await Project.deleteMany({});
    await Task.deleteMany({});

    const admin = await User.create({
        name     : 'Admin User',
        email    : 'admin@example.com',
        password : 'password123',
        role     : 'admin',
    });

    const member = await User.create({
        name     : 'Member User',
        email    : 'member@example.com',
        password : 'password123',
        role     : 'member',
    });

    const project = await Project.create({
        title       : 'Sample Project',
        description : 'A seeded project for demonstration',
        status      : 'active',
        userId      : admin._id,
    });

    const project2 = await Project.create({
        title       : 'Member Project',
        description : 'A project owned by the member user',
        status      : 'active',
        userId      : member._id,
    });

    await Task.create({
        title       : 'Design mockups',
        description : 'Create initial Figma designs',
        status      : 'pending',
        priority    : 'high',
        projectId   : project._id,
        userId      : admin._id,
    });

    await Task.create({
        title       : 'Set up CI/CD',
        description : 'Configure GitHub Actions pipeline',
        status      : 'inProgress',
        priority    : 'medium',
        dueDate     : new Date('2024-12-31'),
        projectId   : project._id,
        userId      : admin._id,
    });

    await Task.create({
        title       : 'Write unit tests',
        description : 'Add Jest coverage for all services',
        status      : 'done',
        priority    : 'low',
        projectId   : project2._id,
        userId      : member._id,
    });

    console.log('Seeded successfully');
    console.log('Admin  — email: admin@example.com  | password: password123');
    console.log('Member — email: member@example.com | password: password123');
    await mongoose.disconnect();
};

seed().catch(console.error);
