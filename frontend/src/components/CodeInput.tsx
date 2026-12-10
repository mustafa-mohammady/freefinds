import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react';

type CodeInputProps = {
  // The digits, e.g. ['4', '8', '2', '', '', '']
  value: string[];
  onChange: (value: string[]) => void;
};

// Six boxes for a 6-digit code.
// - Typing a digit jumps to the next box
// - Backspace in an empty box jumps back
// - Pasting "482913" fills all boxes
export default function CodeInput({ value, onChange }: CodeInputProps) {
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  function focusBox(index: number) {
    boxes.current[index]?.focus();
  }

  function handleType(index: number, typed: string) {
    const digit = typed.replace(/\D/g, '').slice(-1); // only the last digit
    const next = [...value];
    next[index] = digit;
    onChange(next);
    if (digit && index < 5) {
      focusBox(index + 1);
    }
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Backspace' && !value[index] && index > 0) {
      focusBox(index - 1);
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    const digits = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!digits) {
      return;
    }
    event.preventDefault();
    const next = Array.from({ length: 6 }, (_, i) => digits[i] ?? '');
    onChange(next);
    focusBox(Math.min(digits.length, 5));
  }

  return (
    <fieldset className="rounded-xl border border-gray-300 bg-white px-3 pt-1 pb-3">
      <legend className="px-1 text-sm font-semibold text-gray-700">6-digit code</legend>
      <div className="flex justify-between gap-2">
        {value.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              boxes.current[index] = element;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            maxLength={2}
            aria-label={`Digit ${index + 1}`}
            value={digit}
            onChange={(event) => handleType(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
            onFocus={(event) => event.target.select()}
            className="h-14 w-full min-w-0 rounded-lg border border-gray-300 text-center text-2xl font-bold outline-none focus:border-2 focus:border-brand"
          />
        ))}
      </div>
    </fieldset>
  );
}
