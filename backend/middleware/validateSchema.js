
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const reject = (res, message) =>
    res.status(400).json({ message, success: false });

const validateStudentFields = (req, res, next, partial = false) => {
    const body = req.body || {};
    const requiredFields = partial
        ? []
        : ["name", "email", "department", "age", "password"];

    for (const field of requiredFields) {
        if (body[field] === undefined || body[field] === null || body[field] === "") {
            return reject(res, `${field} is required`);
        }
    }

    for (const field of ["name", "email", "department"]) {
        if (body[field] === undefined && partial) continue;
        if (typeof body[field] !== "string" || !body[field].trim()) {
            return reject(res, `${field} must be a non-empty string`);
        }
        body[field] = body[field].trim();
    }

    if (body.email !== undefined) {
        body.email = body.email.toLowerCase();
        if (!emailPattern.test(body.email)) {
            return reject(res, "Please provide a valid email address");
        }
    }

    if (body.age !== undefined) {
        const age = Number(body.age);
        if (!Number.isFinite(age) || age < 18 || age > 50) {
            return reject(res, "Age must be between 18 and 50");
        }
        body.age = age;
    }

    if (body.password !== undefined) {
        if (typeof body.password !== "string") {
            return reject(res, "Password must be a string");
        }
        if (body.password.length < 8) {
            return reject(res, "Password must be at least 8 characters");
        }
    }

    req.body = body;
    return next();
};

export const validateCreateStudent = (req, res, next) =>
    validateStudentFields(req, res, next);

export const validateUpdateStudent = (req, res, next) =>
    validateStudentFields(req, res, next, true);

export const validateLoginStudent = (req, res, next) => {
    const body = req.body || {};
    if (typeof body.email !== "string" || !emailPattern.test(body.email.trim())) {
        return reject(res, "Please provide a valid email address");
    }
    if (typeof body.password !== "string" || !body.password) {
        return reject(res, "Password is required");
    }

    body.email = body.email.trim().toLowerCase();
    req.body = body;
    return next();
};

export default validateCreateStudent;
