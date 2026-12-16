import { useState } from 'react';
import { findAddress, getAddress } from '../../api/geocode';
import type { FeedFilters } from '../../api/items';
import FormField, { inputClass } from '../FormField';
import { CrosshairIcon, MapPinIcon } from '../icons';

type LocationFieldProps = {
  id: string;
  address: string;
  onChange: (change: Pick<FeedFilters, 'address' | 'point'>) => void;
};

// "My location": type an address (Enter) or press Locate
export default function LocationField({ id, address, onChange }: LocationFieldProps) {
  const [text, setText] = useState(address);
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState('');

  async function search() {
    if (!text.trim()) {
      onChange({ address: '', point: null });
      return;
    }
    const point = await findAddress(text).catch(() => null);
    setError(point ? '' : 'Address not found');
    if (point) onChange({ address: text.trim(), point });
  }

  function locate() {
    setIsLocating(true);
    setError('');
    navigator.geolocation?.getCurrentPosition(
      async (position) => {
        const point = { lat: position.coords.latitude, lng: position.coords.longitude };
        const found = await getAddress(point).catch(() => '');
        setText(found || 'My location');
        onChange({ address: found || 'My location', point });
        setIsLocating(false);
      },
      () => {
        setError('Location not available. Type an address instead.');
        setIsLocating(false);
      },
      { timeout: 15000, maximumAge: 60000 },
    );
  }

  return (
    <div>
      <FormField id={id} label="My location">
        <div className="flex items-center gap-2">
          <MapPinIcon className="hidden size-4 shrink-0 text-gray-500 md:block" />
          <input
            id={id}
            type="text"
            placeholder="Address or area"
            value={text}
            onChange={(event) => setText(event.target.value)}
            onBlur={() => void search()}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                void search();
              }
            }}
            className={inputClass}
          />
          <button
            type="button"
            onClick={locate}
            disabled={isLocating}
            className="flex shrink-0 items-center gap-1 rounded-md bg-brand-light px-2.5 py-1 text-sm font-semibold text-brand hover:bg-green-100 disabled:opacity-70"
          >
            <CrosshairIcon className="hidden size-3.5 md:block" />
            {isLocating ? '…' : 'Locate'}
          </button>
        </div>
      </FormField>
      {error && <p className="mt-1 px-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}
