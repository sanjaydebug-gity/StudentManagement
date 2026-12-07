import path from 'path';
import multer from 'multer';

const storage = multer.memoryStorage();

const allowedExtensions = ['.jpeg', '.jpg', '.png', '.gif', '.webp'];

const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const isImageMime = file.mimetype && file.mimetype.startsWith('image/');

    if (allowedExtensions.includes(ext) && isImageMime) {
        cb(null, true);
    } else {
        const error = new Error('Invalid file type. Only JPEG, JPG, PNG, GIF, and WEBP images are allowed');
        error.statusCode = 400;
        cb(error, false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 1024 * 1024 * 5 } // 5MB
});

export default upload;