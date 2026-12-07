const studentFields = ["name", "email", "department", "age", "password"];
const updateAllowedFields = [...studentFields, "removeImage"];

const validateStudent = (req, res, next, { partial = false } = {}) => {
    const body = { ...(req.body || {}) };
    const allowedFields = partial ? updateAllowedFields : studentFields;
    const unknownFields = Object.keys(body).filter((field) => !allowedFields.includes(field));

    if (unknownFields.length > 0) {
        return res.status(400).json({
            message: `Unsupported fields: ${unknownFields.join(", ")}`,
            success: false
        });
    }

    if (partial) {
        if (body.password === "") {
            delete body.password;
        }
        if (body.removeImage !== undefined) {
            body.removeImage = body.removeImage === true || body.removeImage === "true";
            if (!body.removeImage) {
                delete body.removeImage;
            }
        }
    }

    if (!partial) {
        const missingFields = studentFields.filter((field) => body[field] === undefined);
        if (missingFields.length > 0) {
            return res.status(400).json({
                message: `Missing required fields: ${missingFields.join(", ")}`,
                success: false
            });
        }
    } else if (Object.keys(body).length === 0 && !req.file) {
        return res.status(400).json({
            message: "Provide at least one field or an image to update",
            success: false
        });
    }

    for (const field of ["name", "email", "department"]) {
        if (body[field] === undefined) continue;

        if (typeof body[field] !== "string" || !body[field].trim()) {
            return res.status(400).json({
                message: `${field} must be a non-empty string`,
                success: false
            });
        }

        body[field] = body[field].trim();
    }

    if (body.email !== undefined) {
        body.email = body.email.toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
            return res.status(400).json({
                message: "email must be a valid email address",
                success: false
            });
        }
    }

    if (body.age !== undefined) {
        const numericAge = Number(body.age);
        if (body.age === "" || !Number.isFinite(numericAge) || numericAge < 18 || numericAge > 50) {
            return res.status(400).json({
                message: "age must be a number between 18 and 50",
                success: false
            });
        }
        body.age = numericAge;
    }

    if (body.password !== undefined) {
        if (typeof body.password !== "string" || body.password.length < 8) {
            return res.status(400).json({
                message: "password must be at least 8 characters",
                success: false
            });
        }
    }

    req.body = body;
    next();
};

export const validateCreateStudent = (req, res, next) =>
    validateStudent(req, res, next);

export const validateUpdateStudent = (req, res, next) =>
    validateStudent(req, res, next, { partial: true });

export const validateLoginStudent = (req, res, next) => {
    const body = { ...(req.body || {}) };
    if (typeof body.email !== "string" || !body.email.trim()) {
        return res.status(400).json({
            message: "email is required",
            success: false
        });
    }
    if (typeof body.password !== "string" || !body.password) {
        return res.status(400).json({
            message: "password is required",
            success: false
        });
    }
    body.email = body.email.trim().toLowerCase();
    req.body = body;
    next();
};
