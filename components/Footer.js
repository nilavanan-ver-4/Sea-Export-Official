const Footer = () => {
  return (
    <footer className="bg-primary-blue text-gray-300 py-12 w-full">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Contact Us</h3>
            <div className="flex items-center mb-2">
              <span className="mr-2">
                 {/* Placeholder for Phone Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.158l-2.493 1.66a3 3 0 002.942 2.942l1.66-2.493a1 1 0 011.158-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </span>
              <span>+91-44-25911997 / 854</span>
            </div>
            <div className="flex items-center mb-2">
              <span className="mr-2">
                {/* Placeholder for Email Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 4v5a2 2 0 002 2h14a2 2 0 002-2v5" />
                </svg>
              </span>
              <span>brittoseafoodexports@gmail.com</span>
            </div>
             <div className="flex items-start">
              <span className="mr-2 mt-1">
                {/* Placeholder for Location Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </span>
              <p>
                No:4/1, Balakrishnan Street, Tondiarpet,<br/>
                Chennai - 600081<br/>
                Tamil Nadu,<br/>
                India.
              </p>
            </div>
          </div>

          {/* Our Products */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Our Products</h3>
            <ul>
              <li className="mb-2"><a href="#" className="hover:underline">Frozen Seafoods</a></li>
              <li className="mb-2"><a href="#" className="hover:underline">Pasteurized Crab Meat</a></li>
              <li className="mb-2"><a href="#" className="hover:underline">Chilled Seafoods</a></li>
              <li className="mb-2"><a href="#" className="hover:underline">Live Seafoods</a></li>
              <li className="mb-2"><a href="#" className="hover:underline">Ready to Eat</a></li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Get in Touch</h3>
             <div className="flex items-center mb-2">
              <span className="mr-2">
                 {/* Placeholder for Phone Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.158l-2.493 1.66a3 3 0 002.942 2.942l1.66-2.493a1 1 0 011.158-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </span>
              <span>+91-44-25911997 / 854</span>
            </div>
            <div className="flex items-center mb-2">
              <span className="mr-2">
                {/* Placeholder for Email Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 4v5a2 2 0 002 2h14a2 2 0 002-2v-5M3 8l.77-1.53a1 1 0 011.6-.64L12 11l6.63-4.17a1 1 0 011.6.64L21 8m-18 4v5a2 2 0 002 2h14a2 2 0 002-2v-5" />
                </svg>
              </span>
              <span>brittoseafoodexports@gmail.com</span>
            </div>
             <div className="flex items-start">
              <span className="mr-2 mt-1">
                {/* Placeholder for Location Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </span>
              <p>
                No:4/1, Balakrishnan Street, Tondiarpet,<br/>
                Chennai - 600081<br/>
                Tamil Nadu,<br/>
                India.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-center md:text-left mb-4 md:mb-0">&copy; 2023 Britto Seafood Exports. All rights reserved.</p>
          <p className="text-center md:text-right">Design - Iart Designs</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;