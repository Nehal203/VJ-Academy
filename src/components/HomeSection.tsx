'use client';
import React from "react";
import { motion } from "framer-motion";

export default function HomeSection() {
  return (
    <section
      id="/"
      className="relative bg-white overflow-hidden py-12 md:py-20 px-4 md:px-6 lg:px-12"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center">

        <motion.div
          className="flex-1 text-center lg:text-left mb-8 lg:mb-0"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-[#f8e4c2] text-[#111] font-medium text-xs md:text-sm px-3 md:px-4 py-2 rounded-full mb-4 md:mb-5 shadow-sm">
            Unlock Your IELTS Success with <span className="font-bold">VJ ACADEMY</span>
          </span>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-gray-900 mb-4 md:mb-5">
            Your Pathway <br />
            To <span className="text-[#ee5a36]">a High IELTS Score</span> <br />
            and <span className="text-[#ee5a36]">Global Opportunities</span>
          </h1>

          <p className="text-gray-500 text-sm md:text-base lg:text-lg leading-relaxed mb-6 md:mb-8 max-w-2xl mx-auto lg:mx-0">
            Prepare for IELTS with expert trainers, personalized guidance, and proven strategies. Whether your goal is study abroad, work overseas, or immigration — we help you achieve the band score you need.
          </p>

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 md:gap-4">
            <motion.button
              className="bg-[#ee5a36] hover:bg-[#fc2e00] cursor-pointer text-white px-4 md:px-6 py-2 md:py-3 rounded-lg shadow-md font-medium transition text-sm md:text-base"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              Book Free Demo
            </motion.button>

            <motion.button
              className="bg-purple-100 cursor-pointer text-[#ee5a36] hover:bg-purple-200 px-4 md:px-6 py-2 md:py-3 rounded-lg shadow-md font-medium transition text-sm md:text-base"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              Enroll Now
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          className="flex-1 mt-8 lg:mt-0 relative flex justify-center w-full"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[380px] md:h-[380px] lg:w-[420px] lg:h-[420px] rounded-full bg-purple-100 top-4 sm:top-6 md:top-8 lg:top-10 right-2 sm:right-4 md:right-6 lg:right-8 -z-10"></div>

          <img
            src="/images/home.png"
            alt="Student"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg relative z-0"
          />

          <motion.div
            className="absolute top-4 sm:top-6 md:top-8 right-8 sm:right-12 md:right-16 lg:right-20 bg-white shadow-lg rounded-lg px-3 md:px-4 py-2 md:py-3 flex items-center space-x-2 md:space-x-3 border border-gray-100"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center bg-purple-100 text-purple-600 text-sm md:text-lg font-bold">
              📹
            </div>
            <div>
              <p className="text-sm md:text-lg font-semibold text-gray-800">8K+</p>
              <p className="text-xs md:text-sm text-gray-500">Average Score Achieved</p>
            </div>
          </motion.div>

          <motion.div
            className="absolute top-0 sm:top-2 md:top-4 left-4 sm:left-8 md:left-12 lg:left-15 bg-white shadow-lg rounded-lg px-3 md:px-4 py-2 md:py-3 flex items-center space-x-2 md:space-x-3 border border-gray-100"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center bg-purple-100 text-purple-600 text-sm md:text-lg font-bold">
              🎓
            </div>
            <div>
              <p className="text-sm md:text-lg font-semibold text-gray-800">10K+</p>
              <p className="text-xs md:text-sm text-gray-500">Students Trained</p>
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-4 sm:bottom-6 md:bottom-8 lg:bottom-10 right-6 sm:right-8 md:right-10 lg:right-14 bg-white shadow-lg rounded-lg px-3 md:px-4 py-2 md:py-3 flex items-center space-x-2 md:space-x-3 border border-gray-100"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center bg-purple-100 text-purple-600 text-sm md:text-lg font-bold">
              🧑‍🏫
            </div>
            <div>
              <p className="text-sm md:text-lg font-semibold text-gray-800">500+</p>
              <p className="text-xs md:text-sm text-gray-500"> Certified Trainers</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
