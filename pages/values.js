import React from 'react';

const Values = () => {
  return (
    <div className="relative min-h-screen bg-gray-900 text-white overflow-hidden py-12">
      {/* Background elements (placeholders) */}
      <div className="absolute inset-0 z-0">
        {/* Placeholder for abstract shapes */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        {/* Placeholder for rocket image */}
        <img src="/placeholder-rocket.png" alt="Rocket" className="absolute bottom-10 right-20 w-60 h-auto z-10" />
         {/* Placeholder for wavy background graphic */}
        <img src="/wavy-background.svg" alt="Wavy Background" className="absolute bottom-0 left-0 w-full h-auto opacity-50" />
      </div>

      <div className="container mx-auto text-center z-10 relative">
        <h1 className="text-5xl font-bold mb-12">Our Values</h1>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          {/* Mission */}
          <div className="bg-white text-gray-800 p-6 rounded-lg shadow-lg w-80 border border-dashed border-gray-300">
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-green-500 text-white mx-auto mb-4"><i className="fas fa-bullseye text-xl"></i></div> {/* Placeholder Icon */}
            <h2 className="text-2xl font-semibold mb-4">Mission</h2>
            <p className="text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          </div>

          {/* Vision */}
          <div className="bg-white text-gray-800 p-6 rounded-lg shadow-lg w-80 border border-dashed border-gray-300">
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-500 text-white mx-auto mb-4"><i className="fas fa-search text-xl"></i></div> {/* Placeholder Icon */}
            <h2 className="text-2xl font-semibold mb-4">Vision</h2>
            <p className="text-gray-600">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          </div>

          {/* Values */}
          <div className="bg-white text-gray-800 p-6 rounded-lg shadow-lg w-80 border border-dashed border-gray-300">
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-purple-500 text-white mx-auto mb-4"><i className="fas fa-gem text-xl"></i></div> {/* Placeholder Icon */}
            <h2 className="text-2xl font-semibold mb-4">Values</h2>
            <p className="text-gray-600">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Values;