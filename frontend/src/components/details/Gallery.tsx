import { useState, type UIEvent } from 'react';

type GalleryProps = { photos: string[]; title: string };

// Desktop: big photo, small photos below (click = show big).
// Mobile: full-width photos, swipe to change, dots below.
export default function Gallery({ photos, title }: GalleryProps) {
  const [current, setCurrent] = useState(0);

  // Mobile: which photo is visible after swiping
  function onScroll(event: UIEvent<HTMLDivElement>) {
    const box = event.currentTarget;
    setCurrent(Math.round(box.scrollLeft / box.clientWidth));
  }

  return (
    <div>
      {/* Desktop */}
      <div className="hidden md:block">
        <img
          src={photos[current]}
          alt={title}
          className="aspect-[4/3] w-full rounded-2xl bg-gray-100 object-cover"
        />
        {photos.length > 1 && (
          <div className="mt-3 flex gap-3">
            {photos.map((photo, index) => (
              <button
                key={photo}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Show photo ${index + 1}`}
                className={`size-24 overflow-hidden rounded-xl border-2 ${
                  index === current
                    ? 'border-brand'
                    : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <img src={photo} alt="" className="size-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Mobile */}
      <div className="relative md:hidden">
        <div onScroll={onScroll} className="flex snap-x snap-mandatory overflow-x-auto">
          {photos.map((photo, index) => (
            <img
              key={photo}
              src={photo}
              alt={index === 0 ? title : `Photo ${index + 1}`}
              className="aspect-[4/3] w-full shrink-0 snap-center bg-gray-100 object-cover"
            />
          ))}
        </div>
        {photos.length > 1 && (
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {photos.map((photo, index) => (
              <span
                key={photo}
                className={`size-2 rounded-full ${index === current ? 'bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
