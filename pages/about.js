import React from 'react';

const About = () => {
  return (
    <div className="relative bg-gray-900 text-white min-h-screen flex items-center justify-center p-8">
      {/* Background placeholder */}
      <div className="absolute inset-0 z-0">
        {/* You can replace this div with an actual background image */}
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: 'url(/placeholder-background.jpg)' }}></div>
      </div>

      <div className="relative z-10 container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left section: Text content */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold text-orange-500 mb-6">
            Grow Your Business With Us Now?
          </h1>
          <p className="text-lg text-gray-300 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <div className="flex space-x-4 mb-8">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full transition duration-300">
              More Info
            </button>
            <button className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white font-bold py-3 px-8 rounded-full transition duration-300">
              Sign Up
            </button>
          </div>
          <div className="flex space-x-4 text-gray-400">
            {/* Placeholder social media icons */}
            <i className="fab fa-facebook text-2xl hover:text-white cursor-pointer"></i>
            <i className="fab fa-twitter text-2xl hover:text-white cursor-pointer"></i>
            <i className="fab fa-linkedin text-2xl hover:text-white cursor-pointer"></i>
          </div>
        </div>

        {/* Right section: Circular images */}
        <div className="flex justify-center md:justify-end items-center space-x-4">
          <img src="/placeholder-person1.jpg" alt="Person 1" className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-orange-500" />
          <img src="/placeholder-person2.jpg" alt="Person 2" className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-orange-500" />
          <img src="/placeholder-person3.jpg" alt="Person 3" className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-orange-500" />
        </div>
      </div>
    </div>
  );
};

export default About;