import { redirect } from 'next/navigation';

/** 404 route: redirects any unmatched path back to the home page. */
export default function NotFound() {
  redirect('/');
}
