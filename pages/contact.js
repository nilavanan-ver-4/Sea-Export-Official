import React from 'react';

const Contact = () => {
  return (
    <div className="bg-gray-800 text-white py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-4">Contact Us</h1>
        <p className="text-center text-gray-300 mb-12 max-w-3xl mx-auto">
          Lorem ipsum dolor sit amet consectetur adipiscing elit. Reiciendis dignissimos eaque doloremque, nulla mollitia facilis temporibus ullam voluptas nostrum consequuntur? Fugiat vitae sint quo est eveniet perspiciatis eum asperiores ipsam.
        </p>

        <div className="flex flex-wrap -mx-4">
          {/* Contact Info Section */}
          <div className="w-full lg:w-1/2 px-4 mb-8 lg:mb-0">
            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-4">
                  <div className="bg-white rounded-full p-3">
                    <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m0 0l7 7M19 10v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Address</h4>
                  <p className="text-gray-300">4871 Sugar Camp Road,<br />Owatonna, Minnesota,<br />55060</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-4">
                  <div className="bg-white rounded-full p-3">
                     <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2V5zM15 7v3a2 2 0 01-2 2H9m10-7v3a2 2 0 01-2 2h-3m0 0l3 3m-3-3l-3 3"></path></svg>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Phone</h4>
                  <p className="text-gray-300">561-456-2321</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-4">
                  <div className="bg-white rounded-full p-3">
                     <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.5a1.5 1.5 0 01-3 0m3 0v-3"></path></svg>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Email</h4>
                  <p className="text-gray-300">example@email.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Send Message Form */}
          <div className="w-full lg:w-1/2 px-4">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Send Message</h3>
              <form>
                <div className="mb-4">
                  <input type="text" id="name" className="w-full px-4 py-3 border-b border-gray-300 focus:outline-none focus:border-blue-500 text-gray-800" placeholder="Full Name" />
                </div>
                <div className="mb-4">
                  <input type="email" id="email" className="w-full px-4 py-3 border-b border-gray-300 focus:outline-none focus:border-blue-500 text-gray-800" placeholder="Email" />
                </div>
                <div className="mb-6">
                  <textarea id="message" rows="4" className="w-full px-4 py-3 border-b border-gray-300 focus:outline-none focus:border-blue-500 text-gray-800" placeholder="Type your Message..."></textarea>
                </div>
                <button type="submit" className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition duration-200">Send</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
