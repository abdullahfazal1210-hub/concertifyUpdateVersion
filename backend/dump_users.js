import mongoose from 'mongoose';
import User from './models/User.js';

mongoose
    .connect('mongodb://localhost:27017/concertify')
    .then(async () => {
        console.log('Connected to MongoDB');

        try {
            // Find all users
            const users = await User.find({});
            console.log('--- ALL USERS DUMP ---');
            users.forEach(u => {
                console.log(`Email: '${u.email}', Username: '${u.username}'`);
            });
            console.log('----------------------');

        } catch (err) {
            console.error('Error fetching users:', err);
        } finally {
            mongoose.connection.close();
        }
    })
    .catch(err => console.error('MongoDB connection error:', err));
