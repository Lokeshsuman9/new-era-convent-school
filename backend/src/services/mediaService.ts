import multer from 'multer';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../middlewares/errorHandler';

// Ensure upload folders exist
const UPLOADS_DIR = path.join(__dirname, '../../public/uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Multer in-memory storage config
const storage = multer.memoryStorage();

// File filter validation
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedTypes = (process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,image/webp,application/pdf').split(',');
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new AppError('Only images (JPEG/PNG/WebP) and PDFs are allowed.', 400) as any, false);
  }
};

export const uploadMiddleware = multer({
  storage,
  limits: {
    fileSize: parseInt(process.env.UPLOAD_LIMIT_MB || '10', 10) * 1024 * 1024,
  },
  fileFilter,
});

// Process uploaded files (WebP compression & scaling)
export const processUpload = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.file) {
      return next(new AppError('No file uploaded.', 400));
    }

    const { mimetype, originalname, buffer } = req.file;
    const timestamp = Date.now();
    let filename = '';
    let relativeUrl = '';

    if (mimetype.startsWith('image/')) {
      // It's an image. Convert to WebP and compress
      const cleanName = path.parse(originalname).name.toLowerCase().replace(/[^a-z0-9]/g, '-');
      filename = `${cleanName}-${timestamp}.webp`;
      const outputPath = path.join(UPLOADS_DIR, filename);

      await sharp(buffer)
        .resize({ width: 1200, withoutEnlargement: true }) // standard max width
        .webp({ quality: 80 }) // 80% compression
        .toFile(outputPath);

      relativeUrl = `/uploads/${filename}`;
    } else {
      // It is a PDF or other file. Save as-is
      const cleanName = path.parse(originalname).name.toLowerCase().replace(/[^a-z0-9]/g, '-');
      const ext = path.parse(originalname).ext;
      filename = `${cleanName}-${timestamp}${ext}`;
      const outputPath = path.join(UPLOADS_DIR, filename);

      fs.writeFileSync(outputPath, buffer);
      relativeUrl = `/uploads/${filename}`;
    }

    res.status(200).json({
      status: 'success',
      data: {
        filename,
        url: relativeUrl,
        sizeBytes: buffer.length,
        mimetype,
      },
    });
  } catch (error) {
    next(error);
  }
};
