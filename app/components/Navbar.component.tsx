'use client';

import Link from 'next/link';
import { useLogout } from '../hooks/useAuth';

export const Navbar = () => {
  const handleLogout = useLogout();
  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/blog" className="text-xl font-bold">
            Blog
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/my-blogs" className="hover:text-yellow-400 transition">
              My Blog
            </Link>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="hover:text-yellow-400 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};
