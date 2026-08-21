import React from "react";

export default function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (
    <section className="bg-gray-50 py-10 min-h-[70vh]">
      <div className="max-w-[1100px] mx-auto px-5">

        <h1 className="text-3xl font-bold text-center mb-8">
          Contact Us
        </h1>

        <div className="bg-white rounded-2xl shadow-sm p-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-semibold mb-4">
                Get In Touch
              </h2>

              <p className="text-gray-600 mb-6">
                Have any questions? We would love to hear from you.
                Fill out the form and our team will get back to you soon.
              </p>

              <div className="space-y-4">

                <div>
                  <h3 className="font-semibold">Address</h3>
                  <p className="text-gray-600">
                    Hyderabad, Telangana, India
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p className="text-gray-600">
                    +91 98765 43210111
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-gray-600">
                    example@gmail.com
                  </p>
                </div>

              </div>
            </div>

            
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              <div>
                <label className="block font-medium mb-1">
                  Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Enter your message"
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
}