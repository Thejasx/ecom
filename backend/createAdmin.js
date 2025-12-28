const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const MONGO_URI = 'mongodb+srv://lynkstasolution_db_user:UdnBD9vz4LegVuhr@cluster0.ccfbutz.mongodb.net/ktu-platform?retryWrites=true&w=majority&appName=Cluster0';

const createAdmin = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB Connected via script');

        const email = 'admin@admin.com';
        const password = 'admin';

        // Check format
        let user = await User.findOne({ email });
        if (user) {
            console.log('Admin already exists');
            user.role = 'admin'; // Ensure role is admin
            await user.save();
            console.log('User updated to Admin role');
        } else {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            user = new User({
                name: 'Admin User',
                email,
                password: hashedPassword,
                role: 'admin'
            });

            await user.save();
            console.log('Admin created successfully');
        }

        console.log('Email: admin@admin.com');
        console.log('Password: admin');
        process.exit();
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
};

createAdmin();
