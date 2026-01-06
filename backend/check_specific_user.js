import mongoose from 'mongoose';
import User from './models/User.js';

mongoose
    .connect('mongodb://localhost:27017/concertify')
    .then(async () => {
        console.log('Connected to MongoDB');

        try {
            const user = await User.findOne({ email: 'Alikhaan@gmail.com' });
            if (user) {
                console.log('--- USER FOUND ---');
                console.log(`ID: ${user._id}`);
                console.log(`Email: ${user.email}`);
                console.log(`Username: '${user.username}'`); // Quotes to see if it's empty or spaces
                console.log('------------------');
            } else {
                console.log('User Alikhaan@gmail.com NOT FOUND');
            }

        } catch (err) {
            console.error('Error fetching user:', err);
        } finally {
            mongoose.connection.close();
        }
    })
    .catch(err => console.error('MongoDB connection error:', err));
