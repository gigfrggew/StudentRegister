import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Student from "../models/StudentModel.js";

async function LoginController(req, res) {

    try {

        const { email, password } = req.body;

        // 1. Find user
        const existingUser = await Student.findOne({ email });

        if (!existingUser) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        // 2. Compare entered password with hashed password
        const passwordMatch = await bcrypt.compare(
            password,
            existingUser.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        // 3. Create JWT
        const token = jwt.sign(
            {
                userId: existingUser._id,
                email: existingUser.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // 4. Send token to frontend
        return res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (error) {

        console.log("Something went wrong while logging in:", error);

        return res.status(500).json({
            message: "Something went wrong while logging in"
        });
    }
}

export default LoginController;