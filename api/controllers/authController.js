
import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';
import { errorHandler, successHandler } from '../utils/responseHandler.js';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

// REGISTER

export const register = async (req, res) => {
    try {
        const { email, password, fullname, role, phone, location } = req.body;

        if (role && !["customer", "provider"].includes(role)) {
            return errorHandler(res, 400, "Invalid role");
        }

        // 1. Basic validation
        if (!email || !password || !fullname) {
            return errorHandler(res, 400, "Missing fields");
        }

        if (!location || !location.coordinates || location.coordinates.length !== 2) {
            return errorHandler(res, 400, "Location is required");
        }

        // 2. Password validation
        if (password.length < 8) {
            return errorHandler(res, 400, "Password must be at least 8 characters long");
        }

        // 3. Check email
        const userExists = await User.findOne({ email });

        if (userExists) {
            return errorHandler(res, 400, "Email is already taken");
        }

        // 4. Hash password
        const hash = await bcrypt.hash(password, 10);

        // 5. Create user
        const newUser = new User({
            fullname,
            email,
            password: hash,
            role,
            phone,
            location
        });

        const savedUser = await newUser.save();

        // 6. Generate JWT
        const token = jwt.sign(
            { id: savedUser._id, email: savedUser.email, role: savedUser.role },
            process.env.JWT,
            { expiresIn: "7d" }
        );

        // 7. Remove password
        const { password: _, ...userDetails } = savedUser.toObject();

        return successHandler(res, 201, "Registered successfully", {
            ...userDetails,
            token
        });

    } catch (error) {
        return errorHandler(res, 500, error.message);
    }
};



// LOGIN
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Basic validation
        if (!email || !password) {
            return errorHandler(res, 400, "Missing fields");
        }

        // 2. Check user exists
        const user = await User.findOne({ email });

        if (!user) {
            return errorHandler(res, 400, "Invalid Credentials");
        }

        // 3. Compare password
        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if (!isPasswordCorrect) {
            return errorHandler(res, 400, "Invalid Credentials");
        }

        // 4. Generate JWT
        const token = jwt.sign(
            { id: user._id, email: user.email, role: user.role },
            process.env.JWT,
            { expiresIn: '7d' }
        );

        // 5. Remove password
        const { password: _, ...otherDetails } = user.toObject();

        return res.status(200).json({
            success: true,
            status: 200,
            token,
            data: otherDetails,
            message: "User logged in successfully"
        });

    } catch (error) {
        return errorHandler(res, 500, error.message);
    }
};


// LOGOUT
export const logout = (req, res) => {
    return res.status(200).json({
        success: true,
        message: 'Logged out successfully'
    });
};
