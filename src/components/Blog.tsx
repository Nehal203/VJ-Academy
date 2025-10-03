'use client';
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const blog = [
  {
    title: "5 Things You Need to Know Before Studying Abroad",
    description:
      "Studying abroad is a dream for many, but it comes with its own challenges. This blog will guide you through the essential things you need to know before applying to universities, preparing for your visa, and settling into a new country.",
    duration: "12 may 2023",
    price: "₹15,000",
    timing: "Morning/Evening/Weekend",
    features: [
      "Reading Strategies",
      "Writing Task 1 & 2",
      "Listening Practice",
      "Speaking Mock Tests",
    ],
    image: "/images/blog1.png",
  },
  {
    title: "Top 10 Common IELTS Mistakes and How to Avoid Them",
    description:
      "Even experienced test-takers make mistakes. In this blog, we’ll highlight the top 10 common IELTS mistakes that students often make and provide tips on how to avoid them, ensuring you have the best chance of acing the exam.",
    duration: "12 may 2023",
    price: "₹12,000",
    timing: "Morning/Evening/Weekend",
    features: [
      "General Reading",
      "Letter Writing",
      "Listening Skills",
      "Speaking Confidence",
    ],
    image: "/images/blog2.png",
  },
  {
    title: "How to Improve Your IELTS Speaking Skills in 30 Days",
    description:
      "Speaking is one of the most challenging sections of the IELTS exam. This blog will guide you on how to improve your speaking skills in just 30 days with effective practice, tips, and real-world scenarios.",
    duration: "12 may 2023",
    price: "₹8,000",
    timing: "Evening/Weekend",
    features: ["Pronunciation Practice", "Fluency Building"],
    image: "/images/blog3.png",
  },
];
export default function Blog() {
  return (
    <div id="blog" className="container mx-auto px-4 py-12">
      <h1 className="text-xl text-[#ee5a36] font-semibold uppercase text-center mb-10">
        Our Blog
      </h1>
      {/* <h2 className="text-3xl md:text-4xl text-center font-bold mb-12">Meet Our IELTS Experts</h2> */}
      <div className="grid gap-8 md:grid-cols-3">
        {blog.map((blog, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ scale: 1.00, boxShadow: "0px 20px 40px rgba(0,0,0,0.15)" }}
          >
            <div className="relative w-full h-48">
              <Image
                src={blog.image}
                alt={blog.title}
                layout="fill"
                objectFit="cover"
                className="rounded-t-xl"
              />
            </div>

            <div className="p-6">
              <h2 className="text-xl font-semibold">{blog.title}</h2>
              <p className="text-gray-600 mt-2">{blog.description}</p>

              <div className="mt-4 flex flex-wrap gap-6 text-gray-700 text-sm">
                <span>{blog.duration}</span>
              </div>

              <div className="mt-6 flex gap-3">
                <motion.button
                  className="px-4 py-2 rounded-lg bg-purple-100 text-[#ee5a36] cursor-pointer"
                  whileHover={{ scale: 1.05, backgroundColor: "#d8b4fe" }}
                  transition={{ duration: 0.3 }}
                >
                  View Detail
                </motion.button>
                
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
