require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function resetPassword() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        rl.question("Enter account email: ", async (email) => {
            rl.question("Enter your new password: ", async (password) => {
                const hashedPassword = await bcrypt.hash(password, 10);

                const user = await User.findOneAndUpdate(
                    { email: email.trim().toLowerCase() },
                    { password: hashedPassword }
                );

                if (user) {
                    console.log("Password reset successfully!");
                } else {
                    console.log("User not found!");
                }

                rl.close();
                await mongoose.disconnect();
            });
        });

    } catch (error) {
        console.log(error.message);
        rl.close();
    }
}

resetPassword();