import React from 'react';

const AdminDashboard = () => {
  return (
    <div>
      <h1>Admin Dashboard Page</h1>
    </div>
  );
};
export default AdminDashboard;
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const LogoPage = () => {
  return (
    <div className="min-h-screen bg-sky-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-white bg-[url('/images/export_bg.png')] bg-cover bg-center">
        <div className="bg-black/50 absolute inset-0 z-0" />
        <div className="z-10 text-center px-6">
          <h1 className="text-5xl font-bold mb-4">Seafood Export</h1>
          <p className="text-xl">Sustainably Sourced. Globally Delivered.</p>
        </div>
      </section>

      {/* Logo Showcase */}
      <section className="py-16 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-6">Our Logo</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-10">
          <Image
            src="/images/seafood-logo-full.jpeg"
            alt="Seafood Export Logo"
            width={300}
            height={300}
            className="rounded shadow-lg"
          />
          <div className="text-left max-w-md">
            <p className="mb-4">
              Our logo blends the essence of the sea with global trade. The fish and wave symbol reflects freshness and flow, while the circular badge reinforces global reach and trust.
            </p>
            <p className="text-sm text-gray-600">
              Available in full color, monochrome, and icon-only variations.
            </p>
          </div>
        </div>

        {/* Color Palette */}
        <div className="my-12">
          <h3 className="text-2xl font-semibold mb-4">Color Palette</h3>
          <div className="flex justify-center gap-4">
            <div className="w-20 h-20 rounded-full bg-blue-800" title="Deep Sea Blue"></div>
            <div className="w-20 h-20 rounded-full bg-cyan-400" title="Aqua Wave"></div>
            <div className="w-20 h-20 rounded-full bg-orange-500" title="Coral Accent"></div>
            <div className="w-20 h-20 rounded-full bg-white border" title="Clean Background"></div>
          </div>
        </div>

        {/* Typography */}
        <div className="my-12">
          <h3 className="text-2xl font-semibold mb-4">Typography</h3>
          <p className="font-sans text-lg mb-2">
            <strong>Primary:</strong> Poppins / Inter (Sans-serif)
          </p>
          <p className="font-serif text-lg">
            <strong>Optional:</strong> Playfair Display (for elegance)
          </p>
        </div>

        {/* CTA */}
        <div className="mt-16">
          <Link
            href="/downloads/seafood-logo-kit.zip"
            className="inline-block bg-blue-700 text-white font-semibold py-3 px-6 rounded-full hover:bg-blue-800 transition"
          >
            Download Logo Kit
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LogoPage;