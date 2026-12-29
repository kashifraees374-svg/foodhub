import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setSuccess("");
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    setSuccess("Thank you. Your message is ready, but online sending is not available yet.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const contactDetails = [
    {
      icon: <Phone size={24} />,
      title: "Order questions",
      detail: "Menu and order details",
    },
    {
      icon: <Mail size={24} />,
      title: "Feedback",
      detail: "Share your suggestions",
    },
    {
      icon: <MapPin size={24} />,
      title: "FoodHub",
      detail: "Explore the full menu",
    },
    {
      icon: <Clock size={24} />,
      title: "Delivery information",
      detail: "Review your delivery details at checkout",
    },
  ];

  return (
    <section
      id="contact"
      className="fh-flow text-white px-6 md:px-12 lg:px-20 py-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-[#FF6B00] uppercase tracking-[4px] font-semibold mb-3">
            FOODHUB SUPPORT
          </p>

          <h2 className="text-3xl md:text-5xl font-extrabold">
            Contact <span className="text-[#FF6B00]">FoodHub</span>
          </h2>

          <p className="fh-muted text-gray-400 max-w-2xl mx-auto mt-5 leading-relaxed">
            Questions or feedback about the menu and ordering experience? Browse our help topics below.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold mb-4">How can we help?</h3>

            <p className="fh-muted text-gray-400 leading-relaxed mb-8">
              From selecting dishes to reviewing your bag, here are the areas we can help you explore.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {contactDetails.map((item, index) => (
                <div
                  key={index}
                  className="fh-panel bg-[#242424] p-6 rounded-xl border border-white/5 hover:border-[#FF6B00] transition duration-300"
                >
                  <div className="text-[#FF6B00] mb-4">{item.icon}</div>

                  <h4 className="font-bold text-lg mb-2">{item.title}</h4>

                  <p className="fh-muted text-gray-400 text-sm break-words">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3 text-gray-300">
              <MessageCircle className="text-[#FF6B00]" size={24} />
              <p>We value your feedback.</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="fh-panel bg-[#242424] p-7 md:p-9 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold mb-2">Share your feedback</h3>

            <p className="fh-muted text-gray-400 text-sm mb-8">
              Prepare your message below. Online message delivery is not currently available.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name */}
              <div>
                <label htmlFor="contact-name" className="block text-gray-300 mb-2">Full name</label>

                <input
                  type="text"
                  id="contact-name" autoComplete="name" name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full bg-[#111111] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-[#FF6B00] transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-300 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  id="contact-email" autoComplete="email" name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-[#111111] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-[#FF6B00] transition"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-gray-300 mb-2">Subject</label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  required
                  className="w-full bg-[#111111] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-[#FF6B00] transition"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-gray-300 mb-2">Your Message</label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows="5"
                  required
                  className="w-full bg-[#111111] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-[#FF6B00] transition resize-none"
                />
              </div>

              {/* Error */}
              {error && <p role="alert" className="text-red-400 text-sm">{error}</p>}

              {/* Success */}
              {success && <p role="status" className="text-green-400 text-sm">{success}</p>}

              {/* Submit */}
              <button
                type="submit"
                className="flex items-center justify-center gap-2 fh-primary bg-[#FF6B00] text-black font-bold py-3 rounded-lg hover:bg-white transition duration-300 cursor-pointer"
              >
                Review message
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
