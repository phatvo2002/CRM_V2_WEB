'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <nav className="container-lg">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            CRM V2
          </Link>
          <ul className="flex gap-6">
            <li>
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/customers" className="text-gray-600 hover:text-gray-900">
                Customers
              </Link>
            </li>
            <li>
              <Link href="/deals" className="text-gray-600 hover:text-gray-900">
                Deals
              </Link>
            </li>
            <li>
              <Link href="/tasks" className="text-gray-600 hover:text-gray-900">
                Tasks
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
