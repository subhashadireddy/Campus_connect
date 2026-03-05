require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./src/models/User");

const fetchUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB...");
        const users = await User.find({}, 'registeredId fullName email role password');
        console.log("--- USER CREDENTIALS ---");
        console.log(JSON.stringify(users, null, 2));
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

fetchUsers();
