import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import bcrypt from 'bcrypt';


export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body; 

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields",
             });
        }
        if(password.length < 6){
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters long",
             });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
             });
        }
        const passwordHash = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            name,
            email,
            password: passwordHash,
        });
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: newUser
        });
    } catch (error) {
        res.status(500).json({
             success: false,
             message: error.message 
            });
    }
}


export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body; 
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid email or password",
            });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid email or password",
            });
        }
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.status(200).json({
            success: true,
            message: "User logged in successfully",
            token,
            user
        });
    } catch (error) {
        res.status(500).json({
             success: false,
             message: error.message 
            });
    }
}


export const getLoggedInUser = async (token) => {
    const decoded = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET);
    console.log("Decoded token:",   decoded);
    const userId = decoded.userId;
    const user = await User.findById(userId);
    return user;
}