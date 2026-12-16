import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { findAddress, getAddress, type Point } from '../../api/geocode';
import { CATEGORIES } from '../../utils/categories';
import ConfirmDialog from '../ConfirmDialog';
import FormField, { inputClass } from '../FormField';
import { ArrowUpIcon, CheckIcon, ChevronDownIcon, CrosshairIcon } from '../icons';
import LocationMap from './LocationMap';
import PhotoPicker, { type Photo } from './PhotoPicker';

type Errors = {
  title?: string;
  category?: string;
  location?: string;
  photos?: string;
  details?: string;
};

export type ItemValues = {
  title: string;
  category: string;
  address: string;
  point: Point | null;
  photos: Photo[];
  details: string;
};

const EMPTY: ItemValues = {
  title: '',
  category: '',
  address: '',
  point: null,
  photos: [],
  details: '',
};

type ItemFormProps = {
  // Edit item: the current data. Add item: nothing (empty form).
  initial?: ItemValues;
  // Sends the form. Throws the server message on error.
  onSave: (formData: FormData) => Promise<void>;
};

// The form of Add item and Edit item
export default function ItemForm({ initial = EMPTY, onSave }: ItemFormProps) {
  const navigate = useNavigate();
  const isEdit = initial !== EMPTY;

  const [title, setTitle] = useState(initial.title);
  const [category, setCategory] = useState(initial.category);
  const [address, setAddress] = useState(initial.address);
  const [point, setPoint] = useState<Point | null>(initial.point);
  const [photos, setPhotos] = useState<Photo[]>(initial.photos);
  const [details, setDetails] = useState(initial.details);

  const [errors, setErrors] = useState<Errors>({});
  const [errorBox, setErrorBox] = useState(''); // message from the server
  const [isSending, setIsSending] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [askDiscard, setAskDiscard] = useState(false);

  const hasChanges =
    title !== initial.title ||
    category !== initial.category ||
    address !== initial.address ||
    point !== initial.point ||
    details !== initial.details ||
    photos.length !== initial.photos.length ||
    photos.some((photo, index) => photo !== initial.photos[index]);

  // ---------- Location ----------

  function setLocationError(message?: string) {
    setErrors((old) => ({ ...old, location: message }));
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setLocationError('Your browser cannot find your location. Type the address instead.');
      return;
    }
    setIsLocating(true);
    setLocationError(undefined);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const newPoint = { lat: position.coords.latitude, lng: position.coords.longitude };
        setPoint(newPoint);
        setIsLocating(false);
        const newAddress = await getAddress(newPoint).catch(() => '');
        if (newAddress) setAddress(newAddress);
      },
      (error) => {
        // Show the real reason
        const messages: Record<number, string> = {
          [error.PERMISSION_DENIED]:
            'Location is blocked. Allow it for this site in the browser, or type the address.',
          [error.POSITION_UNAVAILABLE]:
            'Your device could not find your location. Type the address instead.',
          [error.TIMEOUT]: 'Finding your location took too long. Try again or type the address.',
        };
        setLocationError(messages[error.code]);
        setIsLocating(false);
      },
      { timeout: 15000, maximumAge: 60000 },
    );
  }

  // After typing an address: move the pin there
  async function moveToAddress() {
    if (!address.trim()) return;
    const found = await findAddress(address).catch(() => null);
    if (found) setPoint(found);
  }

  // ---------- Save ----------

  function checkForm() {
    const newErrors: Errors = {};
    if (title.trim().length < 3 || title.trim().length > 80) {
      newErrors.title = 'Title must be 3–80 characters';
    }
    if (!category) newErrors.category = 'Please choose a category';
    if (!address.trim() || !point) newErrors.location = 'Please choose the pick-up location';
    if (photos.length === 0) newErrors.photos = 'Please choose 1–5 images';
    if (details.length > 1000) newErrors.details = 'Max. 1000 characters';
    return newErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorBox('');

    const newErrors = checkForm();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0 || !point) return;

    const formData = new FormData();
    formData.append('title', title.trim());
    formData.append('category', category);
    formData.append('address', address.trim());
    formData.append('latitude', String(point.lat));
    formData.append('longitude', String(point.lng));
    formData.append('details', details.trim());
    // New photos as files. "order": saved photos by id, "new" for each new file.
    formData.append('order', JSON.stringify(photos.map((photo) => photo.publicId ?? 'new')));
    photos.forEach((photo) => photo.file && formData.append('photos', photo.file));

    setIsSending(true);
    try {
      await onSave(formData);
    } catch (error) {
      // The form keeps its data, so the user can try again
      setErrorBox(error instanceof Error ? error.message : 'Something went wrong.');
    } finally {
      setIsSending(false);
    }
  }

  function cancel() {
    if (hasChanges) setAskDiscard(true);
    else navigate(-1);
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-5 md:rounded-2xl md:border md:border-gray-200 md:bg-white md:p-8"
      >
        {/* Title */}
        <div>
          <FormField id="title" label="Title *" invalid={!!errors.title}>
            <input
              id="title"
              type="text"
              maxLength={80}
              placeholder="e.g. Wooden bookshelf"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className={inputClass}
            />
          </FormField>
          <Hint error={errors.title} text="3–80 characters" />
        </div>

        {/* Category */}
        <div>
          <FormField id="category" label="Category *" invalid={!!errors.category}>
            <div className="relative">
              <select
                id="category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className={`${inputClass} appearance-none pr-8 ${category ? '' : 'text-gray-400'}`}
              >
                <option value="" disabled>
                  Choose a category
                </option>
                {CATEGORIES.map((name) => (
                  <option key={name} value={name} className="text-ink">
                    {name}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-1 size-5 -translate-y-1/2" />
            </div>
          </FormField>
          <Hint error={errors.category} />
        </div>

        {/* Pick-up location */}
        <div>
          <FormField id="address" label="Pick-up location *" invalid={!!errors.location}>
            <div className="flex items-center gap-2">
              <input
                id="address"
                type="text"
                autoComplete="street-address"
                placeholder="Street, area, city"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                onBlur={moveToAddress}
                className={inputClass}
              />
              <button
                type="button"
                onClick={useMyLocation}
                disabled={isLocating}
                className="flex shrink-0 items-center gap-2 rounded-lg bg-brand-light px-3 py-2 font-semibold text-brand hover:bg-green-100 disabled:opacity-70"
              >
                <CrosshairIcon className="hidden size-4 sm:block" />
                <span className="sm:hidden">{isLocating ? '…' : 'Locate'}</span>
                <span className="hidden sm:inline">
                  {isLocating ? 'Finding you…' : 'Use my location'}
                </span>
              </button>
            </div>
            <div className="mt-3">
              <LocationMap point={point} onChange={setPoint} />
            </div>
            <p className="mt-2 hidden text-sm text-gray-600 sm:block">
              Drag the pin to the exact place. Only the distance is shown to others, not your exact
              address.
            </p>
          </FormField>
          <Hint error={errors.location} />
        </div>

        {/* Photos: first on phones (like the mobile mockup) */}
        <div className="order-first md:order-none">
          <FormField id="photos" label="Photos * (1–5)" invalid={!!errors.photos}>
            <PhotoPicker
              photos={photos}
              onChange={setPhotos}
              onError={(message) => setErrors({ ...errors, photos: message || undefined })}
            />
            <p className="mt-1 hidden text-sm text-gray-600 sm:block">
              <strong>Upload photos</strong> chooses images from your computer or phone gallery (you
              can also drag them here). <strong>Take photo</strong> opens the phone camera. 1–5
              photos, max. 5 MB each. The first photo is the cover shown in the list.
              {isEdit && ' Removed photos are deleted when you save.'}
            </p>
          </FormField>
          <Hint error={errors.photos} />
        </div>

        {/* Details */}
        <div>
          <FormField id="details" label="Details (optional)" invalid={!!errors.details}>
            <textarea
              id="details"
              rows={4}
              maxLength={1000}
              placeholder="Condition, size, where to pick it up..."
              value={details}
              onChange={(event) => setDetails(event.target.value)}
              className={`${inputClass} resize-y`}
            />
          </FormField>
          <Hint error={errors.details} text="Max. 1000 characters" />
        </div>

        {errorBox && (
          <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-red-700">
            {errorBox}
          </p>
        )}

        {/* Phones: big main button, "Cancel" below. Desktop: both on the right. */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={cancel}
            className="rounded-lg px-6 py-3 font-semibold hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSending}
            className="flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-70"
          >
            {isEdit ? (
              <CheckIcon className="hidden size-5 sm:block" />
            ) : (
              <ArrowUpIcon className="hidden size-5 sm:block" />
            )}
            {isEdit && (isSending ? 'Saving…' : 'Save changes')}
            {!isEdit && (isSending ? 'Uploading…' : 'Upload item')}
          </button>
        </div>
      </form>

      <ConfirmDialog
        open={askDiscard}
        icon="warning"
        title="Discard your changes?"
        cancelLabel="Keep editing"
        confirmLabel="Discard"
        confirmStyle="dark"
        onCancel={() => setAskDiscard(false)}
        onConfirm={() => navigate(-1)}
      >
        {isEdit
          ? 'If you leave, your changes will not be saved.'
          : 'If you leave, what you typed and the photos you chose will be lost.'}
      </ConfirmDialog>
    </>
  );
}

// Red error under a field, or a grey hint (hint only on bigger screens)
function Hint({ error, text }: { error?: string; text?: string }) {
  if (error) return <p className="mt-1 px-1 text-sm text-red-700">{error}</p>;
  if (text) return <p className="mt-1 hidden px-1 text-sm text-gray-600 sm:block">{text}</p>;
  return null;
}
