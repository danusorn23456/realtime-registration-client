import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Realtime Registration Demo',
};

/** App-wide shell: sets page metadata and renders the top nav bar around every page. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased`} suppressHydrationWarning>
      <body suppressHydrationWarning className="h-screen flex flex-col overflow-hidden">
        <nav className="p-4 h-16 fixed w-full text-zinc-950 flex items-center z-20 bg-white border-b border-b-zinc-100">
          <Link href="/" className="text-lg font-bold text-primary">
            Registration.IO
          </Link>
          {/* staff-only screens portal their staff-presence stack in here, see StaffPresencePortal */}
          <div id="staff-presence-slot" className="ml-auto flex items-center" />
        </nav>
        {children}
      </body>
    </html>
  );
}
