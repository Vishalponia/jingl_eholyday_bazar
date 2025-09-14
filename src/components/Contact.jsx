import React from 'react';

const Contact = () => {
  return (
    <section
      id="contact"
      className="max-w-screen-xl container mx-auto px-4 md:px-20 py-12 text-center"
    >
      <h1 className="text-3xl font-bold mb-4 underline">Contact For Any Query</h1>
      <p className="text-lg text-gray-700">Please fill out the form below to contact me</p>

      <div className="flex flex-col items-center justify-center mt-6">
        <form className="bg-slate-100 w-full max-w-lg px-8 py-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-6">Send Your Message</h2>

          {/* Full Name */}
          <div className="flex flex-col mb-4 text-left">
            <label htmlFor="name" className="block text-gray-700 font-bold">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              required
              placeholder="Enter Your Name"
              className="shadow rounded-lg bg-white px-5 py-2 mt-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Email Address */}
          <div className="flex flex-col mb-4 text-left">
            <label htmlFor="email" className="block text-gray-700 font-bold">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="Enter Your Email Address"
              className="shadow rounded-lg bg-white px-5 py-2 mt-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col mb-4 text-left">
            <label htmlFor="message" className="block text-gray-700 font-bold">
              Message
            </label>
            <textarea
              id="message"
              rows="4"
              required
              placeholder="Enter Your Message"
              className="shadow rounded-lg bg-white px-5 py-2 mt-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-black text-white font-medium rounded-xl px-6 py-2 hover:bg-slate-800 transition duration-300"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
