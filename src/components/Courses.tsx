'use client';
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const courses = [
  {
    title: "IELTS Academic Training",
    description:
      "Complete preparation for IELTS Academic module (ideal for university admissions abroad",
    duration: "8 Weeks",
    price: "₹15,000",
    timing: "Morning/Evening/Weekend",
    features: [
      "Reading Strategies",
      "Writing Task 1 & 2",
      "Listening Practice",
      "Speaking Mock Tests",
    ],
    image: "/images/course1.png",
  },
  {
    title: "IELTS General Training",
    description:
      "Focused training for IELTS General module for immigration and work purposes",
    duration: "6 Weeks",
    price: "₹12,000",
    timing: "Morning/Evening/Weekend",
    features: [
      "General Reading",
      "Letter Writing",
      "Listening Skills",
      "Speaking Confidence",
    ],
    image: "/images/course2.png",
  },
  {
    title: "Spoken English Classes",
    description:
      "Build fluency and confidence in English speaking with interactive practice.",
    duration: "4 Weeks",
    price: "₹8,000",
    timing: "Evening/Weekend",
    features: ["Pronunciation Practice", "Fluency Building"],
    image: "/images/course3.png",
  },
  // {
  //   title: "IELTS General Training",
  //   description:
  //     "Focused training for IELTS General module for immigration and work purposes",
  //   duration: "6 Weeks",
  //   price: "₹12,000",
  //   timing: "Morning/Evening/Weekend",
  //   features: [
  //     "General Reading",
  //     "Letter Writing",
  //     "Listening Skills",
  //     "Speaking Confidence",
  //   ],
  //   image: "/images/course4.png",
  // },
];

export default function Courses() {
  return (
    <div id="courses" className="container mx-auto px-4 py-12">
      <h1 className="text-xl text-[#ee5a36] font-semibold uppercase text-center mb-0">
        Our Courses
      </h1>
      <h2 className="text-3xl md:text-4xl text-center font-bold mb-12">Meet Our IELTS Experts</h2>


      <div className="grid gap-8 md:grid-cols-3">
        {courses.map((course, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ scale: 1.05, boxShadow: "0px 20px 40px rgba(0,0,0,0.15)" }}
          >
            <div className="relative w-full h-48">
              <Image
                src={course.image}
                alt={course.title}
                layout="fill"
                objectFit="cover"
                className="rounded-t-xl"
              />
            </div>

            <div className="p-6">
              <h2 className="text-xl font-semibold">{course.title}</h2>
              <p className="text-gray-600 mt-2">{course.description}</p>

              <div className="mt-4 flex flex-wrap gap-6 text-gray-700 text-sm">
                <span>⏳ {course.duration}</span>
                <span>💰 {course.price}</span>
                <span>📅 {course.timing}</span>
              </div>

              <div className="mt-4">
                <h3 className="font-medium">Course Features:</h3>
                <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                  {course.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex gap-3">
                <motion.button
                  className="px-4 py-2 rounded-lg bg-purple-100 text-[#ee5a36] cursor-pointer"
                  whileHover={{ scale: 1.05, backgroundColor: "#d8b4fe" }}
                  transition={{ duration: 0.3 }}
                >
                  View Detail
                </motion.button>
                <motion.button
                  className="px-4 py-2 rounded-lg bg-[#ee5a36] text-white cursor-pointer"
                  whileHover={{ scale: 1.05, backgroundColor: "[#fc2e00]" }}
                  transition={{ duration: 0.3 }}
                >
                  <a href="#contact">Enroll Now</a>
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
