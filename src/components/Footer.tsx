'use client';
import { FaFacebookF, FaInstagram, FaYoutube, FaPhoneAlt } from "react-icons/fa";
import { MdEmail, MdLocationOn, MdAccessTime } from "react-icons/md";
import { motion } from "framer-motion";

export default function Footer() {
  const footerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const socialHover = { scale: 1.2, transition: { duration: 0.3 } };

  return (
    <footer className="bg-black text-white py-10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

        <motion.div
          variants={footerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold mb-4">VJ Academy – IELTS Coaching Institute</h2>
          <p className="text-gray-400 mb-4">
            Your trusted partner for IELTS preparation with expert faculty and proven results.
          </p>
          <div className="flex space-x-4 text-gray-400">
            <motion.a whileHover={socialHover} href="https://www.justdial.com/Vadodara/Vj-Academy-Near-Malhar-Pointakota-Akota/0265PX265-X265-220613000250-F4P4_BZDET"><span className="text-blue-600 font-bold">J</span><span className="font-bold text-orange-500">d</span></motion.a>
            {/* <motion.a whileHover={socialHover} href="#"><FaFacebookF /></motion.a> */}
            <motion.a whileHover={socialHover} href="https://www.instagram.com/vjacademy/?hl=en"><FaInstagram /></motion.a>
            <motion.a whileHover={socialHover} href="http://youtube.com/@vjacademy"><FaYoutube /></motion.a>
          </div>
        </motion.div>

        <motion.div
          variants={footerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#home" className="hover:text-white">Home</a></li>
            <li><a href="#about" className="hover:text-white">About Us</a></li>
            <li><a href="#courses" className="hover:text-white">Courses</a></li>
            <li><a href="#contact" className="hover:text-white">Contact Us</a></li>
          </ul>
        </motion.div>

        <motion.div
          variants={footerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold mb-4">Our Courses</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#courses" className="hover:text-white">IELTS Academic</a></li>
            <li><a href="#courses" className="hover:text-white">IELTS General</a></li>
            <li><a href="#courses" className="hover:text-white">Spoken English</a></li>
            <li><a href="#courses" className="hover:text-white">Crash Courses</a></li>
          </ul>
        </motion.div>

        <motion.div
          variants={footerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold mb-4">Contact Info</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-center space-x-2">
              <FaPhoneAlt /> <span>+91 9426113583</span>
            </li>
            <li className="flex items-center space-x-2">
              <MdEmail /> <span>info@vjacademy.com</span>
            </li>
            <li className="flex items-center space-x-2">
              <MdLocationOn /> <span>Vadodara, Gujarat</span>
            </li>
            <li className="flex items-center space-x-2">
              <MdAccessTime /> <span>Mon-Sun: 7AM-9PM</span>
            </li>
          </ul>
        </motion.div>
      </div>

      <motion.div
        className="border-t border-gray-700 mt-8 pt-4 text-sm flex flex-col md:flex-row justify-between items-center text-gray-400 px-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p>© 2024 VJ Academy. All rights reserved.</p>
        <div className="space-x-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </motion.div>
    </footer>
  );
}
