const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        const adminEmail = 'admin@example.com';
        const adminPassword = 'adminpassword123';

        const userExists = await User.findOne({ email: adminEmail });

        if (userExists) {
            console.log('Admin user already exists');
            userExists.role = 'admin';
            await userExists.save();
            console.log('Updated existing user to admin');
        } else {
            const user = await User.create({
                name: 'Admin User',
                email: adminEmail,
                password: adminPassword,
                role: 'admin',
            });
            console.log('Admin user created successfully');
            console.log('Email: ' + adminEmail);
            console.log('Password: ' + adminPassword);
        }

        process.exit();
    } catch (error) {
        console.error('Error: ' + error.message);
        process.exit(1);
    }
};

createAdmin();
