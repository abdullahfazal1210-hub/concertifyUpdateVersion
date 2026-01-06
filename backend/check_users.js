import mongoose from 'mongoose';
import User from './models/User.js';

mongoose
    .connect('mongodb://localhost:27017/concertify')
    .then(async () => {
        console.log('Connected to MongoDB');

        try {
            const users = await User.find({});
            console.log('--- ALL USERS ---');
            users.forEach(u => {
                console.log(`ID: ${u._id}`);
                console.log(`Email: ${u.email}`);
                console.log(`Username: ${u.username}`);
                console.log('-----------------');
            });
        } catch (err) {
            console.error('Error fetching users:', err);
        } finally {
            mongoose.connection.close();
        }
    })
    .catch(err => console.error('MongoDB connection error:', err));
