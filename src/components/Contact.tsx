"use client";
import Image from "next/image";
import { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };

  const fadeUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } };

  return (
    <section id="contact" className="px-6 md:px-20 py-16 bg-white">
      <motion.h2
        className="text-[#ee5a36] font-semibold mb-0 text-center text-2xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Contact Us
      </motion.h2>
      <h2 className="text-3xl md:text-4xl text-center font-bold mb-12">Get in Touch with VJ Academy</h2>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <motion.div
          className=""
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gray-600 mb-6">
            Want to improve your IELTS band score? Have questions about our programs? Our expert consultants are here to guide you every step of the way. Fill out the form below or connect with us directly on WhatsApp for instant support.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name*"
              className="w-full border rounded p-3 outline-none"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address*"
              className="w-full border rounded p-3 outline-none"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Mobile Number*"
              className="w-full border rounded p-3 outline-none"
              value={form.phone}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Write Message*"
              className="w-full border rounded p-3 outline-none"
              rows={4}
              value={form.message}
              onChange={handleChange}
              required
            />
            <motion.button
              type="submit"
              className="px-6 py-3 bg-[#ee5a36] text-white rounded shadow hover:bg-[#fc2e00] cursor-pointer transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact on WhatsApp →
            </motion.button>
          </form>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="absolute -top-4 -right-4 w-40 h-40 bg-purple-200 -z-10 rounded"></div>
          <Image
            src="/images/contact.png"
            alt="Contact"
            width={500}
            height={400}
            className="rounded-lg"
          />
        </motion.div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: <FaMapMarkerAlt />, title: "Office Address", desc: "Kalati Avenue, Swami Shivanand Marg, Near Malhar Point, Punit Nagar, Haripura, Vadodara, Gujarat 390007" },
          { icon: <FaPhoneAlt />, title: "Contact Number", desc: "+91 9426113583" },
          { icon: <FaEnvelope />, title: "Email Address", desc: "info@vjacademy.com" },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            className="flex items-start gap-3 bg-purple-50 p-6 rounded-lg"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-[#ee5a36] text-2xl">{item.icon}</div>
            <div>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2887.186402068144!2d-79.38318458450958!3d43.65322617912143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b34d7472d7f2f%3A0x3cd44b6db84aaf8c!2sHilton%20Toronto!5e0!3m2!1sen!2sca!4v1677657326476!5m2!1sen!2sca"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          className="rounded-lg"
        ></iframe>
      </motion.div>
    </section>
  );
}
