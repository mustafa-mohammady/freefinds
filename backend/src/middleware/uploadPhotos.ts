import type { NextFunction, Request, Response } from 'express';
import multer from 'multer';

// Reads the "photos" files: only images, max. 5 files, max. 5 MB each
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { files: 5, fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, done) => done(null, file.mimetype.startsWith('image/')),
}).array('photos', 5);

export function uploadPhotos(req: Request, res: Response, next: NextFunction) {
  upload(req, res, (error) => {
    if (error) {
      return res.status(400).json({ message: 'Please choose 1–5 images (max. 5 MB each)' });
    }
    next();
  });
}
