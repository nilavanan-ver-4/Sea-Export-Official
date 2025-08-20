import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation } from 'swiper/modules';

const Exports = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12 relative overflow-hidden"> {/* Added relative and overflow-hidden */}
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        {/* Placeholder for abstract shapes */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        {/* Placeholder for rocket image */}
        {/* You might need to adjust the path for the image */}
        <img src="/placeholder-rocket.png" alt="Rocket" className="absolute bottom-10 right-20 w-60 h-auto z-10" />
         {/* Placeholder for wavy background graphic */}
        {/* You might need to adjust the path for the image */}
        <img src="/wavy-background.svg" alt="Wavy Background" className="absolute bottom-0 left-0 w-full h-auto opacity-50" />
      </div>
      <div className="container mx-auto text-center mb-10 relative z-10"> {/* Added relative and z-10 */}
        <h1 className="text-5xl font-bold mb-4">Our Exports</h1> {/* Adjusted z-index for text */}
        <p className="text-lg text-gray-400">Swipe through our diverse range of export products.</p> {/* Adjusted z-index for text */}
      </div>
      

      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide className="z-10"> {/* Added z-10 */}
          <div className="bg-white rounded-lg shadow-xl overflow-hidden max-w-2xl mx-auto">
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Export Product 1</h2>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/2">
                  <img src="/images/placeholder-product-1.jpg" alt="Product 1" className="w-full h-auto rounded-md" />
                </div>
                <div className="md:w-1/2 text-gray-700">
                  <h3 className="text-xl font-medium mb-2">Details:</h3>
                  <p className="mb-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                  <p className="mb-2">Origin: Country A</p>
                  <p className="mb-2">Quantity: 1000 units</p>
                  <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="z-10"> {/* Added z-10 */}
           <div className="bg-white rounded-lg shadow-xl overflow-hidden max-w-2xl mx-auto">
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Export Product 2</h2>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/2">
                  <img src="/images/placeholder-product-2.jpg" alt="Product 2" className="w-full h-auto rounded-md" />
                </div>
                <div className="md:w-1/2 text-gray-700">
                  <h3 className="text-xl font-medium mb-2">Details:</h3>
                  <p className="mb-2">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                  <p className="mb-2">Origin: Country B</p>
                  <p className="mb-2">Quantity: 500 units</p>
                   <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
        {/* Add more SwiperSlides for other export products */}
      </Swiper>

       <style jsx global>{`
        .swiper {
          width: 100%;
          height: 100%;
        }
      `}</style>
    </div> // closing div for the main container
  );
};

export default Exports;