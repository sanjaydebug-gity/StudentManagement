import Student from "../model/Student.js";
import cloudinary from "../config/cloudinary.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

const destroyCloudinaryImage = async (publicId) => {
    if (!publicId) return;
    try {
        await cloudinary.uploader.destroy(publicId);
    } catch (error) {
        logger.warn("Failed to remove image from Cloudinary", {
            error: error.message
        });
    }
};

const createStudentRecord = async (req, res, next, successMessage) => {
    let uploadedPublicId = "";
    try {
        const existingStudent = await Student.findOne({ email: req.body.email }).select("_id");
        if (existingStudent) {
            return res.status(409).json({
                message: "A student with this email already exists",
                success: false
            });
        }

        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        const studentData = {
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            password: hashedPassword,
            role: "student"
        };

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            studentData.imageurl = result.secure_url;
            studentData.imagePublicId = result.public_id;
            uploadedPublicId = result.public_id;
        }

        const student = await Student.create(studentData);
        const publicStudent = student.toObject();
        delete publicStudent.password;

        return res.status(201).json({
            message: successMessage,
            student: publicStudent
        });
    } catch (error) {
        await destroyCloudinaryImage(uploadedPublicId);
        next(error);
    }
};

export const getStudents = async (req, res, next) => {
    try {
        const students = await Student.find().select("-password");
        res.status(200).json(students);
    } catch (error) {
        next(error);
    }
};

export const addStudent = (req, res, next) =>
    createStudentRecord(req, res, next, "Student created successfully");

export const registerStudent = (req, res, next) =>
    createStudentRecord(req, res, next, "Student registered successfully");

export const getStudent = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id).select("-password");
        if (!student) {
            return res.status(404).json({
                message: "Student not found",
                success: false
            });
        }
        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
};

export const updateStudent = async (req, res, next) => {
    let newlyUploadedPublicId = "";
    try {
        const existingStudent = await Student.findById(req.params.id);
        if (!existingStudent) {
            return res.status(404).json({
                message: "Student not found",
                success: false
            });
        }

        const { removeImage, ...updateData } = req.body;

        if (updateData.password) {
            updateData.password = await bcrypt.hash(updateData.password, 10);
        }

        const previousImagePublicId = existingStudent.imagePublicId;
        let shouldDeleteOldImage = false;

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            updateData.imageurl = result.secure_url;
            updateData.imagePublicId = result.public_id;
            newlyUploadedPublicId = result.public_id;
            shouldDeleteOldImage = Boolean(previousImagePublicId);
        } else if (removeImage) {
            updateData.imageurl = "";
            updateData.imagePublicId = "";
            shouldDeleteOldImage = Boolean(previousImagePublicId);
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                returnDocument: "after",
                runValidators: true
            }
        ).select("-password");

        if (shouldDeleteOldImage) {
            await destroyCloudinaryImage(previousImagePublicId);
        }

        return res.status(200).json({
            message: "Student updated successfully",
            student
        });
    } catch (error) {
        await destroyCloudinaryImage(newlyUploadedPublicId);
        next(error);
    }
};

export const deleteStudent = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({
                message: "Student not found",
                success: false
            });
        }

        await destroyCloudinaryImage(student.imagePublicId);

        res.status(200).json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

const getCookieOptions = () => {
    const isProduction = process.env.NODE_ENV === "production";
    return {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
    };
};

export const loginStudent = async (req, res, next) => {
    try {
        const student = await Student.findOne({ email: req.body.email }).select("+password");
        if (!student) {
            return res.status(401).json({
                message: "Invalid email or password",
                success: false
            });
        }

        const isMatch = await bcrypt.compare(req.body.password, student.password);
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password",
                success: false
            });
        }

        const token = jwt.sign(
            { id: student._id, role: student.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            ...getCookieOptions(),
            maxAge: 24 * 60 * 60 * 1000
        });

        const publicStudent = student.toObject();
        delete publicStudent.password;

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            student: publicStudent
        });
    } catch (error) {
        next(error);
    }
};

export const getCurrentUser = async (req, res, next) => {
    try {
        const student = await Student.findById(req.user.id).select("-password");
        if (!student) {
            return res.status(404).json({
                message: "Student not found",
                success: false
            });
        }
        res.status(200).json({ success: true, student });
    } catch (error) {
        next(error);
    }
};

export const logoutStudent = (req, res) => {
    res.clearCookie("token", getCookieOptions());
    res.status(200).json({
        success: true,
        message: "Logout successful"
    });
};

export const getDashboard = async (req, res, next) => {
    try {
        const [totalStudents, departments, recentStudents] = await Promise.all([
            Student.countDocuments(),
            Student.aggregate([
                { $group: { _id: "$department", value: { $sum: 1 } } },
                { $sort: { value: -1, _id: 1 } }
            ]),
            Student.find()
                .select("-password")
                .sort({ _id: -1 })
                .limit(5)
        ]);

        res.status(200).json({
            success: true,
            data: {
                totalStudents,
                departmentCount: departments.length,
                departments: departments.map((department) => ({
                    name: department._id,
                    value: department.value
                })),
                recentStudents
            }
        });
    } catch (error) {
        next(error);
    }
};
