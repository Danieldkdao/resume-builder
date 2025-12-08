"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";

type NavbarLink = {
  text: string;
  path: string;
};

type Props = {
  links: NavbarLink[];
};

export default function ResponsiveNavbarLinks({ links }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div className="flex items-center">
      <div className="hidden md:flex items-center gap-4">
        {links.map((item, index) => (
          <Link href={item.path} key={index} className="text-gray-700">
            {item.text}
          </Link>
        ))}
      </div>
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden p-2 rounded hover:bg-gray-100 text-gray-700 transition"
        aria-label="Open navigation menu"
      >
        <LuMenu size={24} />
      </button>

      <div
        className={`fixed inset-0 z-40 transition ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setIsOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-64 bg-white shadow-2xl transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between p-4 border-b">
            <span className="text-lg font-semibold text-gray-800">Menu</span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded hover:bg-gray-100 transition"
              aria-label="Close navigation menu"
            >
              <LuX size={22} />
            </button>
          </div>
          <div className="flex flex-col p-4 gap-3">
            {links.map((item, index) => (
              <Link
                href={item.path}
                key={index}
                className="text-gray-700 text-base hover:text-green-600 transition"
                onClick={() => setIsOpen(false)}
              >
                {item.text}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
