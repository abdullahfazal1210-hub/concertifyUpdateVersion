import mongoose from 'mongoose';
import User from './models/User.js';

mongoose
    .connect('mongodb://localhost:27017/concertify')
    .then(async () => {
        console.log('Connected to MongoDB');

        try {
            const users = await User.find({ username: { $regex: /Abdullah/i } });
            console.log('--- USERS WITH NAME ABDULLAH ---');
            if (users.length === 0) {
                console.log("No users found with name 'Abdullah'");
            } else {
                users.forEach(u => {
                    console.log(`ID: ${u._id}`);
                    console.log(`Email: ${u.email}`);
                    console.log(`Username: ${u.username}`);
                    console.log('-----------------');
                });
            }

            console.log('--- CHECKING ALIKHAAN AGAIN ---');
            const ali = await User.findOne({ email: { $regex: /Alikhaan/i } });
            if (ali) {
                console.log(`Ali Email: ${ali.email}`);
                console.log(`Ali Username: ${ali.username}`);
            } else {
                console.log("Ali not found.");
            }

        } catch (err) {
            console.error('Error fetching users:', err);
        } finally {
            mongoose.connection.close();
        }
    })
    .catch(err => console.error('MongoDB connection error:', err));
