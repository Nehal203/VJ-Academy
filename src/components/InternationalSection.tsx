'use client';
import React from "react";
import { motion } from "framer-motion";

export default function InternationalSection() {
  return (
    <section id="international" className="py-20 px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">

        <motion.img
          src="/images/international.png"
          alt="IELTS discussion"
          className="w-full md:w-[560px] h-[600px] rounded-lg shadow-lg"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />

        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-xl text-[#ee5a36] font-semibold mb-2">
            About VJ ACADEMY
          </h2>
          
          <h3 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            International <span className="text-[#ee5a36]">English Language</span> Testing System <span className="text-[#ee5a36]">(IELTS)</span>
          </h3>
          <p className="mb-4 text-gray-600 text-lg">
            IELTS is one of the world’s most recognized exams for studying, working, or migrating abroad. At VJ Academy, our IELTS Coaching Program is designed to help students achieve their dream scores through expert training, personalized learning, and real exam practice.

          </p>
          <ul className="list-disc list-inside space-y-3 text-gray-700 text-lg">
            <li><strong>Complete Coverage</strong>: Listening, Reading, Writing, and Speaking – all four modules taught in detail.</li>
            <li><strong>Expert Trainers</strong>: Certified IELTS instructors with proven track records of high-band results.</li>
            <li><strong>Personalized Support</strong>: One-on-one feedback sessions and diagnostic tests to identify strengths and areas to improve.</li>
            <li><strong>Real Exam Practice</strong>: Full-length mock tests in actual test conditions to boost confidence.</li>
            <li><strong>Flexible Learning</strong>: Online and offline batches available to suit every student’s schedule.</li>
            <li><strong>Result-Oriented Training</strong>: Focus on strategies and tips that maximize band scores.</li>
          </ul>
        </motion.div>

      </div>
    </section>
  );
}
