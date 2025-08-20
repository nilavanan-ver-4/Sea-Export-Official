import React from 'react';
import Link from 'next/link';
import Image from 'next/image'; // Assuming you have an image for the logo

const Navbar = () => {
  return (
    <nav className="bg-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
            {/* Replace with your actual logo image component */}
             <Image src="/images/download.jpeg" alt="Sea Food Exports Logo" width={150} height={50} /> 
        </Link>

        {/* Navigation Links */}
        <ul className="flex space-x-6">
          <li>
            <Link href="/about" className="hover:text-gray-600">
              About Us
            </Link>
          </li>
          <li>
            <Link href="/values" className="hover:text-gray-600">
              Our Values
            </Link>
          </li>
          {/* Our Main Products with Dropdown (Placeholder) */}
          <li className="relative group">
            <Link href="/products" className="hover:text-gray-600">
                Our Main Products
            </Link>
            {/* Dropdown Placeholder */}
            <ul className="absolute hidden group-hover:block bg-white shadow-md mt-2 space-y-2 w-48">
              <li><a href="#" className="block px-4 py-2 hover:bg-gray-100">Product 1</a></li>
              <li><a href="#" className="block px-4 py-2 hover:bg-gray-100">Product 2</a></li>
            </ul>
          </li>
           <li>
            <Link href="/fische-app" className="hover:text-gray-600">
              Fische App
            </Link>
          </li>
           {/* Our Exports with Dropdown (Placeholder) */}
           <li className="relative group">
            <Link href="/exports" className="hover:text-gray-600">
              Our Exports
            </Link>
             {/* Dropdown Placeholder */}
            <ul className="absolute hidden group-hover:block bg-white shadow-md mt-2 space-y-2 w-48">
              <li><a href="#" className="block px-4 py-2 hover:bg-gray-100">Export 1</a></li>
              <li><a href="#" className="block px-4 py-2 hover:bg-gray-100">Export 2</a></li>
            </ul>
          </li>
           {/* New Launches with Dropdown (Placeholder) */}
           <li className="relative group">
            <Link href="/new-launches" className="hover:text-gray-600">
              New Launches
            </Link>
             {/* Dropdown Placeholder */}
            <ul className="absolute hidden group-hover:block bg-white shadow-md mt-2 space-y-2 w-48">
              <li><a href="#" className="block px-4 py-2 hover:bg-gray-100">Launch 1</a></li>
              <li><a href="#" className="block px-4 py-2 hover:bg-gray-100">Launch 2</a></li>
            </ul>
          </li>
           <li>
            <Link href="/contact" className="hover:text-gray-600">
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;