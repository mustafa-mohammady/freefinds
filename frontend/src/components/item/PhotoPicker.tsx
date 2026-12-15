import { useState, type DragEvent } from 'react';
import { CameraIcon, CloseIcon, UploadIcon } from '../icons';

export type Photo = { file: File; preview: string };

type PhotoPickerProps = {
  photos: Photo[];
  onChange: (photos: Photo[]) => void;
  onError: (message: string) => void;
};

const MAX_PHOTOS = 5;
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB

// Photo previews with ✕, plus "Upload photos" (also drag and drop) and "Take photo"
export default function PhotoPicker({ photos, onChange, onError }: PhotoPickerProps) {
  const [isDragging, setIsDragging] = useState(false);

  function addFiles(fileList: FileList | null) {
    const files = Array.from(fileList ?? []);
    const allOk = files.every((file) => file.type.startsWith('image/') && file.size <= MAX_SIZE);

    if (!allOk || photos.length + files.length > MAX_PHOTOS) {
      onError('Please choose 1–5 images');
      return;
    }
    onError('');
    const newPhotos = files.map((file) => ({ file, preview: URL.createObjectURL(file) }));
    onChange([...photos, ...newPhotos]);
  }

  function remove(photo: Photo) {
    URL.revokeObjectURL(photo.preview);
    onChange(photos.filter((p) => p !== photo));
  }

  function drop(event: DragEvent) {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  }

  const tile =
    'flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-gray-300 bg-page text-sm font-semibold text-brand hover:border-brand has-focus-visible:outline-2 has-focus-visible:outline-brand';

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={drop}
      className={`grid grid-cols-3 gap-3 py-2 sm:grid-cols-5 ${isDragging ? 'rounded-lg bg-brand-light' : ''}`}
    >
      {photos.map((photo, index) => (
        <div key={photo.preview} className="relative aspect-square">
          <img
            src={photo.preview}
            alt={index === 0 ? 'Cover photo' : `Photo ${index + 1}`}
            className="size-full rounded-lg object-cover"
          />
          <button
            type="button"
            onClick={() => remove(photo)}
            aria-label={`Remove photo ${index + 1}`}
            className="absolute top-1.5 right-1.5 flex size-8 items-center justify-center rounded-full bg-ink/80 text-white hover:bg-ink"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>
      ))}

      {photos.length < MAX_PHOTOS && (
        <>
          <label className={tile}>
            <UploadIcon className="size-6" />
            <span className="sm:hidden">Upload</span>
            <span className="hidden sm:inline">Upload photos</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(event) => {
                addFiles(event.target.files);
                event.target.value = ''; // the same photo can be chosen again
              }}
            />
          </label>
          <label className={tile}>
            <CameraIcon className="size-6" />
            Take photo
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="sr-only"
              onChange={(event) => {
                addFiles(event.target.files);
                event.target.value = '';
              }}
            />
          </label>
        </>
      )}
    </div>
  );
}
