import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'More About Us',
  description: 'Learn more about our company and team.',
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <h1>About</h1>
      <ul>
        <li>
          <Link href="/about/team">Team</Link>
        </li>
        <li>
          <Link href="/about/contacts">Contacts</Link>
        </li>
      </ul>
      {children}
    </div>
  );
}
