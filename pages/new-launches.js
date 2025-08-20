import React from 'react';

const NewLaunches = () => {
  return (
    <div className="relative bg-gray-900 text-white min-h-screen flex items-center justify-center overflow-hidden">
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

      <div className="container mx-auto px-6 py-16 relative z-10">
        <h1 className="text-6xl font-bold mb-4">
          Boost <br /> Your Startup
        </h1>
        <p className="text-lg mb-8 max-w-md">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Reiciendis dignissimos eaque doloremque, nulla mollitia facilis temporibus ullam voluptas nostrum consequatur? Fugiat vitae sint quo est eveniet perspiciatis eum asperiores ipsam.
        </p>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full flex items-center">
          Boost Now <span className="ml-2">&rarr;</span>
        </button>
        <p className="text-sm mt-8">www.yourwebsitename.com</p>
      </div>
    </div>    
  );
};

export default NewLaunches;