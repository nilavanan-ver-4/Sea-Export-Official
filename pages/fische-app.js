import React from 'react';

const FischeApp = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900 py-12">
      {/* Mobile screen container */}
      <div className="w-80 h-[600px] bg-gray-800 rounded-3xl shadow-xl overflow-hidden flex flex-col border-8 border-gray-700">
        {/* Header */}
        <div className="flex justify-between items-center p-4 bg-gray-700">
          <div className="text-white text-sm">9:41 AM</div>
          <div className="text-white text-sm">📶 🔋</div>
        </div>

        {/* App Content Area */}
        <div className="flex-grow overflow-y-auto p-4 text-gray-300">
          {/* Section 1: Featured Fish */}
          <div className="mb-6">
            <div className="text-center text-lg font-semibold text-white mb-3">Featured Fish</div>
            <div className="flex justify-center">
              <img src="/images/featured-fish-placeholder.png" alt="Featured Fish" className="w-32 h-auto rounded-lg" />
            </div>
            <div className="text-center mt-2">Betta Fish</div>
            <div className="text-center text-blue-400">40% Off</div>
          </div>

          {/* Section 2: Top Selling Fish */}
          <div className="mb-6">
            <div className="text-lg font-semibold text-white mb-3">Top Selling Fish</div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <img src="/images/top-fish-1-placeholder.png" alt="Top Fish 1" className="w-full h-auto rounded-lg" />
                <div className="text-xs mt-1">Goldfish</div>
              </div>
              <div className="text-center">
                <img src="/images/top-fish-2-placeholder.png" alt="Top Fish 2" className="w-full h-auto rounded-lg" />
                <div className="text-xs mt-1">Starfish</div>
              </div>
               <div className="text-center">
                <img src="/images/top-fish-3-placeholder.png" alt="Top Fish 3" className="w-full h-auto rounded-lg" />
                <div className="text-xs mt-1">Angelfish</div>
              </div>
            </div>
          </div>

          {/* Section 3: Sample QR Code Box */}
          <div className="bg-gray-700 p-4 rounded-lg text-center">
            <div className="text-lg font-semibold text-white mb-3">Scan to Download App</div>
            {/* Replace with your sample QR code image */}
            <img src="/images/sample-qr-code.png" alt="Sample QR Code" className="w-32 h-32 mx-auto" />
            <p className="text-sm mt-2 text-gray-400">Scan this code to visit the app download page.</p>
          </div>

           {/* Section 4: More Content Placeholder */}
          <div className="mt-6">
             <div className="text-lg font-semibold text-white mb-3">Explore More</div>
             <p className="text-sm text-gray-400">Placeholder for more app content like categories or articles.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FischeApp;