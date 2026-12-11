import express from "express";
import {
    getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent,
    registerStudent,
    loginStudent,
    getCurrentUser,
    logoutStudent,
    getDashboard
}
from '../controller/studentController.js';
import {
    validateCreateStudent,
    validateUpdateStudent,
    validateLoginStudent
} from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import askGemini from "../controller/aiController.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";



const router = express.Router();

const parseStudentImage = (req, res, next) => {
    upload.fields([
        { name: "image", maxCount: 1 },
        { name: "file", maxCount: 1 },
        { name: "File", maxCount: 1 }
    ])(req, res, (error) => {
        if (error) return next(error);

        const files = [
            req.files?.image?.[0],
            req.files?.file?.[0],
            req.files?.File?.[0]
        ].filter(Boolean);

        if (files.length > 1) {
            return res.status(400).json({
                message: "Upload only one image file",
                success: false
            });
        }

        req.file = files[0];
        next();
    });
};

export const uploadHandler = (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }

    return res.status(200).json({
        message: "File uploaded successfully",
        file: req.file,
    });
};

router.get("/", getStudents);
router.post("/", parseStudentImage, validateCreateStudent, addStudent);

router.post("/upload", parseStudentImage, uploadHandler);
router.post("/register", parseStudentImage, validateCreateStudent, registerStudent);
router.post("/login", validateLoginStudent, loginStudent);
router.post("/logout", logoutStudent);
router.post("/ai", aiRateLimiter, askGemini);
router.get("/me", authMiddleware, getCurrentUser);
router.get("/profile", authMiddleware, getCurrentUser);
router.get("/dashboard", authMiddleware, getDashboard);
router.get("/:id", getStudent);
router.put("/:id", parseStudentImage, validateUpdateStudent, updateStudent);
router.patch("/:id", parseStudentImage, validateUpdateStudent, updateStudent);
router.delete("/:id", deleteStudent);

export default router;
