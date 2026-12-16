import { v2 as cloudinary } from 'cloudinary';

// Photos are stored in Cloudinary; the database keeps only the links (issue #200)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

if (
  !process.env.CLOUDINARY_CLOUD_NAME ||
  !process.env.CLOUDINARY_API_KEY ||
  !process.env.CLOUDINARY_API_SECRET
) {
  console.warn('Cloudinary keys are missing in backend/.env: photo upload will not work');
}

// Upload one photo: max. 1200 px, compressed, in the "freefinds" folder
export function uploadImage(file: Express.Multer.File): Promise<{ url: string; publicId: string }> {
  return new Promise((resolve, reject) => {
    const upload = cloudinary.uploader.upload_stream(
      {
        folder: 'freefinds',
        transformation: [
          { width: 1200, height: 1200, crop: 'limit', quality: 'auto', fetch_format: 'auto' },
        ],
      },
      (error, result) => {
        if (error || !result) return reject(error);
        resolve({ url: result.secure_url, publicId: result.public_id });
      },
    );
    upload.end(file.buffer);
  });
}

export function uploadImages(files: Express.Multer.File[]) {
  return Promise.all(files.map(uploadImage));
}

export async function deleteImage(publicId: string) {
  await cloudinary.uploader.destroy(publicId);
}

// Smaller square picture for lists and the feed
export function thumbnailUrl(publicId: string) {
  return cloudinary.url(publicId, {
    secure: true,
    transformation: [
      { width: 800, height: 800, crop: 'fill', quality: 'auto', fetch_format: 'auto' },
    ],
  });
}
