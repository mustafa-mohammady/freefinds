import type { ReactNode } from 'react';

type FormFieldProps = {
  id: string;
  label: string;
  // true = red border and red label
  invalid?: boolean;
  className?: string;
  children: ReactNode;
};

// A fieldset with the label in the border (like in the mockups).
// Put an <input className={inputClass} /> inside.
export default function FormField({
  id,
  label,
  invalid = false,
  className = '',
  children,
}: FormFieldProps) {
  return (
    <fieldset
      className={`rounded-lg border bg-white px-3 pb-2 ${
        invalid ? 'border-red-700' : 'border-gray-300 focus-within:border-brand'
      } ${className}`}
    >
      <legend
        className={`px-1 text-sm font-semibold ${invalid ? 'text-red-700' : 'text-gray-700'}`}
      >
        <label htmlFor={id}>{label}</label>
      </legend>
      {children}
    </fieldset>
  );
}

export const inputClass = 'w-full bg-transparent py-1 outline-none placeholder:text-gray-400';
