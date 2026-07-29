import Link from 'next/link';
import { cn } from '@/utils';

const MenuStyle = 'relative w-full px-4 py-2 rounded-md flex flex-col duration-100';
/** Home page: lets the user choose to continue as Staff (tracking) or Patient (registration form). */
export default function Home() {
  return (
    <div className="h-screen w-full max-w-xl mx-auto flex flex-col space-y-2 overflow-hidden items-center justify-center px-4">
      <div className={cn(MenuStyle, 'bg-primary hover:bg-primary/90 text-white')}>
        <Link href="/registration/tracker" className="absolute inset-0" />
        Continue as Staff
        <ul className="flex flex-col space-y-0 text-xs list-disc pl-4">
          <li>tracking realtime patient registration progress.</li>
          <li>not allow to edit.</li>
        </ul>
      </div>
      <div className={cn(MenuStyle, 'bg-white text-primary hover:bg-primary/10 border-primary')}>
        <Link href="/registration/form" className="absolute inset-0" />
        Continue as Patient
        <ul className="flex flex-col space-y-0 text-xs list-disc pl-4">
          <li>registration form.</li>
          <li>each form input activity can be tracked by staff.</li>
        </ul>
      </div>
    </div>
  );
}
