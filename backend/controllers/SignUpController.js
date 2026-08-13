import Student from "../models/StudentModel.js";
import bcrypt from "bcryptjs"
async function SignUpController(req, res) {
    try {
        const {
            name,
            email,
            password,
            gender,
            degree,
            hobbies
        } = req.body;

        
        const existingUser = await Student.findOne({ email });
        
        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }
        
        const hashedPassword = await bcrypt.hash(password, 10)

        await Student.create({
            name,
            email,
            password: hashedPassword,
            gender,
            degree,
            hobbies
        });

        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        console.log(
            "Something went wrong while creating user:",
            error
        );

        res.status(500).json({
            message: "Something went wrong while creating user"
        });
    }
}

export default SignUpController;