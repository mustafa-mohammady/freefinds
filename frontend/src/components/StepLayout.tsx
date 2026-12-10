import type { ReactNode } from 'react';
import { ArrowLeftIcon } from './icons';

type StepLayoutProps = {
  icon: ReactNode;
  title: string;
  subtitle: ReactNode;
  // Mobile only: the back arrow in the top left corner
  onBack?: () => void;
  children: ReactNode;
};

// The page frame for the "Forgot password" steps.
// Desktop: white card, round icon, centred text.
// Mobile: no card, no icon, back arrow, text on the left.
export default function StepLayout({ icon, title, subtitle, onBack, children }: StepLayoutProps) {
  return (
    <main className="min-h-screen bg-page px-6 py-6 font-sans text-ink sm:flex sm:items-center sm:justify-center sm:py-10">
      <div className="mx-auto w-full max-w-sm sm:max-w-md sm:rounded-2xl sm:border sm:border-gray-200 sm:bg-white sm:px-14 sm:py-12">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="mb-6 text-ink sm:hidden"
          >
            <ArrowLeftIcon className="size-6" />
          </button>
        )}

        <div className="mx-auto hidden size-14 items-center justify-center rounded-full bg-brand-light text-brand sm:flex">
          {icon}
        </div>

        <h1 className="text-3xl font-bold sm:mt-4 sm:text-center">{title}</h1>
        <div className="mt-2 text-gray-600 sm:text-center">{subtitle}</div>

        {children}
      </div>
    </main>
  );
}
