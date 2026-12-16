import FormField from '../FormField';
import { ChevronDownIcon } from '../icons';

type SelectFieldProps = {
  id: string;
  label: string;
  value: string;
  options: { value: string; label: string; disabled?: boolean }[];
  onChange: (value: string) => void;
  className?: string;
};

// A <select> inside the fieldset look
export default function SelectField({
  id,
  label,
  value,
  options,
  onChange,
  className,
}: SelectFieldProps) {
  return (
    <FormField id={id} label={label} className={className}>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full appearance-none bg-transparent py-1 pr-7 outline-none"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2" />
      </div>
    </FormField>
  );
}
