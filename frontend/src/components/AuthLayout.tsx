import type { ReactNode } from 'react';
import { GiftIcon } from './icons';

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  hideSubtitleOnMobile?: boolean;
  children: ReactNode;
};

// The page frame for Log in, Sign up and Forgot password:
// logo, title and subtitle. On mobile there is no card,
// from "sm" (640px) on there is a white card.
export default function AuthLayout({
  title,
  subtitle,
  hideSubtitleOnMobile = false,
  children,
}: AuthLayoutProps) {
  return (
    <main className="flex min-h-screen justify-center bg-page px-6 py-10 font-sans text-ink sm:items-center">
      <div className="w-full max-w-sm sm:max-w-md sm:rounded-2xl sm:border sm:border-gray-200 sm:bg-white sm:px-14 sm:py-12">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-brand text-white">
          <GiftIcon className="size-8" />
        </div>

        <h1 className="mt-4 text-center text-3xl font-bold">{title}</h1>
        <p
          className={`mt-2 text-center text-gray-600 ${hideSubtitleOnMobile ? 'hidden sm:block' : ''}`}
        >
          {subtitle}
        </p>

        {children}
      </div>
    </main>
  );
}
