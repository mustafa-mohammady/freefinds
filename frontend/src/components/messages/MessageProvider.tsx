import { useEffect, useState, type ReactNode } from 'react';
import { CheckIcon } from '../icons';
import { MessageContext, type Message } from './messageContext';

// Shows one message at a time at the bottom of the screen, for 5 seconds
export default function MessageProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<Message | null>(null);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 5000);
    return () => clearTimeout(timer);
  }, [message]);

  function undo() {
    message?.onUndo?.();
    setMessage(null);
  }

  const isError = message?.type === 'error';

  return (
    <MessageContext.Provider value={setMessage}>
      {children}

      {/* bottom-24 on phones: above the bottom bar */}
      <div
        aria-live="polite"
        className="fixed inset-x-4 bottom-24 z-50 flex justify-center md:bottom-6"
      >
        {message && (
          <div className="flex w-full max-w-md items-center gap-3 rounded-xl bg-white px-4 py-3 font-semibold shadow-lg">
            <span
              className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
                isError ? 'bg-red-50 text-red-700' : 'bg-brand-light text-brand'
              }`}
            >
              {isError ? '!' : <CheckIcon className="size-4" />}
            </span>
            <p className="flex-1">{message.text}</p>
            {message.onUndo && (
              <button type="button" onClick={undo} className="text-brand hover:underline">
                Undo
              </button>
            )}
          </div>
        )}
      </div>
    </MessageContext.Provider>
  );
}
