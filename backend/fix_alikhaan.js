import mongoose from 'mongoose';
import User from './models/User.js';

mongoose
    .connect('mongodb://localhost:27017/concertify')
    .then(async () => {
        console.log('Connected to MongoDB');

        try {
            // Case insensitive search for email containing 'alihkaan' or 'ali'
            const email = "Alikhaan@gmail.com";
            const user = await User.findOne({ email: { $regex: new RegExp(email, "i") } });

            if (user) {
                console.log(`Found User: ${user.email} with current username: '${user.username}'`);
                user.username = "Alikhaan";
                await user.save();
                console.log(`UPDATED username to: ${user.username}`);
            } else {
                console.log(`User with email ${email} NOT FOUND.`);

                // Debug: print all emails
                const all = await User.find({}, 'email username');
                console.log("Existing Emails:", all.map(u => u.email));
            }

        } catch (err) {
            console.error('Error updating user:', err);
        } finally {
            mongoose.connection.close();
        }
    })
    .catch(err => console.error('MongoDB connection error:', err));
