import { useState } from 'react';

type PhotoGridProps = { photos: string[]; title: string };

// Desktop: one big photo and two small ("+1" if there are more).
// Mobile: one photo at a time (swipe) with "1 / 3".
export default function PhotoGrid({ photos, title }: PhotoGridProps) {
  const [current, setCurrent] = useState(0);
  const [big, ...small] = photos;
  const more = photos.length - 3;

  return (
    <>
      {/* Desktop */}
      <div
        className={`hidden h-80 grid-rows-[minmax(0,1fr)] gap-1 overflow-hidden md:grid ${small.length > 0 ? 'grid-cols-[2fr_1fr]' : ''}`}
      >
        <img src={big} alt={title} className="size-full min-h-0 object-cover" />
        {small.length > 0 && (
          <div className="grid min-h-0 grid-rows-2 gap-1">
            {small.slice(0, 2).map((photo, index) => (
              <div key={photo} className="relative min-h-0">
                <img src={photo} alt="" className="size-full object-cover" />
                {index === 1 && more > 0 && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-xl font-bold text-white">
                    +{more}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mobile */}
      <div className="relative md:hidden">
        <div
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
          onScroll={(event) => {
            const box = event.currentTarget;
            setCurrent(Math.round(box.scrollLeft / box.clientWidth));
          }}
        >
          {photos.map((photo, index) => (
            <img
              key={photo}
              src={photo}
              alt={index === 0 ? title : ''}
              className="aspect-square w-full shrink-0 snap-center object-cover"
            />
          ))}
        </div>
        {photos.length > 1 && (
          <span className="absolute right-3 bottom-3 rounded-full bg-ink/75 px-2.5 py-0.5 text-sm font-semibold text-white">
            {current + 1} / {photos.length}
          </span>
        )}
      </div>
    </>
  );
}
