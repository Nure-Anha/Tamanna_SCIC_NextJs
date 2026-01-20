"use client";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav
      className="sticky top-0 z-50 shadow-md bg-[#3BC1A8]"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-white text-xl font-bold tracking-wide">
          ShopEase
        </h1>

        {/* Links */}
        <div className="flex space-x-6 text-white font-medium">
          <Link
            href="/"
            className="px-4 py-1 rounded-full bg-[#249E94] transition text-white font-semibold "
          >
            Home
          </Link>

          <Link
            href="/items"
            className="px-4 py-1 rounded-full bg-[#249E94] transition text-white font-semibold"
          >
            Items
          </Link>

          <Link
            href="/login"
            className="px-4 py-1 rounded-full bg-[#249E94] transition text-white font-semibold"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
