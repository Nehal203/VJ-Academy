'use client';
import React from "react";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  return (
    <section id="choose-us" className="py-20 bg-gray-50 relative">
      <div className="max-w-6xl mx-auto text-center px-6 md:px-8">
        
        <motion.h4
          className="text-sm md:text-base font-semibold text-[#ee5a36] tracking-wide mb-2"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Why Choose Us
        </motion.h4>

        <motion.h2
          className="text-2xl md:text-4xl font-extrabold text-gray-900 mb-20"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Why <span className="text-gray-900">VJ Academy</span> is Your <br />
          Best Choice for <span className="text-[#ee5a36]">IELTS Success</span>
        </motion.h2>

        <div className="relative flex justify-center items-center h-[600px] w-full">
          
          <div className="w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden shadow-lg border-4 border-white z-10">
            <motion.img
              src="/images/choose.png"
              alt="Expert Team"
              className="w-full h-full object-cover"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            />
          </div>

          <motion.div
            className="absolute top-4 left-[15%] w-64 bg-white p- rounded-lg shadow-md"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-semibold text-lg mb-2">Expert Faculty</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Learn from highly qualified and certified IELTS trainers with years of experience. Our expert faculty provide proven strategies, practical tips, and personalized guidance to help you confidently master every module.
            </p>
          </motion.div>

          <motion.div
            className="absolute top-2 right-[15%] w-64 bg-white p-5 rounded-lg shadow-md"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-semibold text-lg mb-2">Flexible Timings</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              We offer morning, afternoon, evening, and weekend batches – specially designed to suit students, working professionals, and anyone with a busy schedule.
            </p>
          </motion.div>

          <motion.div
            className="absolute top-55 left-[0%] w-64 bg-white p-5 rounded-lg shadow-md"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-semibold text-lg mb-2">Proven Success</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              VJ Academy has helped thousands of students consistently achieve 7+ and 8+ band scores, ensuring admissions to top universities and smooth visa approvals worldwide.
            </p>
          </motion.div>

          <motion.div
            className="absolute top-1/3 right-0 w-64 bg-white p-6 rounded-lg shadow-md"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="font-semibold text-lg mb-2">Updated Material</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Get access to study material designed as per the latest IELTS exam pattern, covering vocabulary, grammar, practice exercises, and mock tests.
            </p>
          </motion.div>

          <motion.div
            className="absolute bottom-1 left-[15%] w-64 bg-white p-4 rounded-lg shadow-md"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="font-semibold text-lg mb-2">Personalized Mentoring</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Our one-on-one sessions, detailed progress tracking, and customized improvement plans are designed to identify your strengths and overcome weaknesses.
            </p>
          </motion.div>

          <motion.div
            className="absolute bottom-1 right-[12%] w-64 bg-white p-5 rounded-lg shadow-md"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h3 className="font-semibold text-lg mb-2">Mock Tests</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Experience full-length practice tests under real exam-like conditions, followed by in-depth evaluation and feedback to boost your confidence and performance.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
