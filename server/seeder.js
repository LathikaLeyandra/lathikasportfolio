import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Project from './models/Project.js';
import connectDB from './config/db.js';
import projects from './data/projects.js';

dotenv.config();

connectDB();

const importData = async () => {
    try {
        await Project.deleteMany();
        await User.deleteMany();

        const createdUsers = await User.insertMany([
            {
                name: 'Admin',
                email: 'admin@example.com',
                password: 'password123', // Will be hashed by pre-save middleware but insertMany bypasses it!
            }
        ]);

        // Workaround for hashing via insertMany - let's create it properly
        await User.deleteMany();
        const adminUser = new User({
            name: 'Lathika Leyandra',
            email: 'lathikaleyandra295@gmail.com',
            password: 'adminpassword',
        });

        await adminUser.save();

        await Project.insertMany(projects);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Project.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
