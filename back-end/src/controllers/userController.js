import jwt from "jsonwebtoken"
import User from "../models/User.js"
//import { jwtConfig } from "../config/auth.js"
import JWTService from "../utils/jwt.js"
import logger from "../utils/logger.js"
import { sendOtpEmail } from "../services/emailService.js";


export const register = async (req, res) => {
    try {
        const { name, email, password, phone, address, role } = req.body;


        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }


        const assignedRole = role || "user";


        const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes


        const user = await User.create({
            name,
            email,
            password,
            phone,
            address,
            role: assignedRole,
            otpCode,
            otpExpires,
            isVerified: false,
        });


        await sendOtpEmail(user.email, otpCode);


        const { password: _, otpCode: __, otpExpires: ___, ...userResponse } = user.toObject();


        res.status(201).json({
            success: true,
            message:
                "User registered successfully. Please verify the OTP sent to your email or phone.",
            user: userResponse,
        });
    } catch (error) {
        console.error("Register error:", error);
        res.status(500).json({
            success: false,
            message: error.message || "Server error",
        });
    }
};
export const createAdmin = async (req, res) => {
    try {
        const { name, email, password, phone, address } = req.body;

        // // 1️⃣ Verify the requester has admin privilege
        // if (!req.user || (req.user.role !== "superadmin" && req.user.role !== "admin")) {
        //     return res.status(403).json({
        //         success: false,
        //         message: "Access denied. Only admins can create another admin.",
        //     });
        // }

        // 2️⃣ Check for existing admin account
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "An account with this email already exists.",
            });
        }

        // 3️⃣ Create admin user (no OTP)
        const user = await User.create({
            name,
            email,
            password,
            phone,
            address,
            role: "admin",
            isVerified: true,
            otpCode: null,
            otpExpires: null,
        });

        // 4️⃣ Remove sensitive fields before returning
        const { password: _, otpCode: __, otpExpires: ___, ...userResponse } = user.toObject();

        res.status(201).json({
            success: true,
            message: "Admin account created successfully.",
            user: userResponse,
        });
    } catch (error) {
        console.error("Create Admin Error:", error);
        res.status(500).json({
            success: false,
            message: error.message || "Internal Server Error",
        });
    }
};

export const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const user = await User.findOne({ email });
        if (!user)
            return res.status(404).json({ success: false, message: "User not found" });

        if (user.isVerified)
            return res
                .status(400)
                .json({ success: false, message: "User already verified" });

        if (user.otpCode !== otp || user.otpExpires < Date.now())
            return res
                .status(400)
                .json({ success: false, message: "Invalid or expired OTP" });

        // Mark user as verified
        user.isVerified = true;
        user.otpCode = undefined;
        user.otpExpires = undefined;
        await user.save();

        // Generate tokens
        const accessToken = JWTService.generateToken(
            { id: user._id, role: user.role },
            "access"
        );
        const refreshToken = JWTService.generateToken(
            { id: user._id, role: user.role },
            "refresh"
        );

        // Return single user object with tokens
        const userResponse = {
            id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            address: user.address,
            role: user.role,
            accessToken,
            refreshToken,
        };

        res.status(200).json({
            success: true,
            message: "OTP verified successfully!",
            user: userResponse,
        });
    } catch (error) {
        console.error("OTP Verification error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).select("+password");
        if (!user)
            return res.status(401).json({ success: false, message: "Invalid credentials" });

        if (!user.isVerified)
            return res.status(403).json({
                success: false,
                message: "Account not verified. Please verify via OTP first.",
            });

        const isMatch = await user.comparePassword(password);
        if (!isMatch)
            return res.status(401).json({ success: false, message: "Invalid credentials" });

        const accessToken = JWTService.generateToken({ id: user._id, role: user.role }, "access");
        const refreshToken = JWTService.generateToken({ id: user._id, role: user.role }, "refresh");

        res.status(200).json({
            success: true,
            data: {
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                    address: user.address,
                    role: user.role,
                },
                tokens: { accessToken, refreshToken },
            },
        });
    } catch (error) {
        logger.error("Login error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)

        res.status(200).json({
            success: true,
            data: user,
        })
    } catch (error) {
        logger.error("Get profile error:", error)
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const updateProfile = async (req, res) => {
    try {
        const { name, phone, address, preferences } = req.body

        const user = await User.findByIdAndUpdate(
            req.user.id,
            { name, phone, address, preferences },
            { new: true, runValidators: true },
        )

        res.status(200).json({
            success: true,
            data: user,
        })
    } catch (error) {
        logger.error("Update profile error:", error)
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body

        const user = await User.findById(req.user.id).select("+password")

        // Check current password
        const isMatch = await user.comparePassword(currentPassword)
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect",
            })
        }

        // Update password
        user.password = newPassword
        await user.save()

        res.status(200).json({
            success: true,
            message: "Password updated successfully",
        })
    } catch (error) {
        logger.error("Change password error:", error)
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}
