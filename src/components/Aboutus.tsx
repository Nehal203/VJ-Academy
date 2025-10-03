'use client';

import React from 'react';
import Image from 'next/image';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import { motion } from 'framer-motion';

const teamMembers = [
  {
    name: "Ralph Edwards",
    role: "Senior IELTS Trainer",
    img: "/images/team1.png",
    socials: {
      facebook: "#",
      instagram: "#",
      twitter: "#",
    },
  },
  {
    name: "Leslie Alexander",
    role: "Language Coach",
    img: "/images/team2.png",
    socials: {
      facebook: "#",
      instagram: "#",
      twitter: "#",
    },
  },
  {
    name: "Savannah Nguyen",
    role: "IELTS Specialist",
    img: "/images/team3.png",
    socials: {
      facebook: "#",
      instagram: "#",
      twitter: "#",
    },
  },
  {
    name: "Darrell Steward",
    role: "Consultant & Mentor",
    img: "/images/team4.png",
    socials: {
      facebook: "#",
      instagram: "#",
      twitter: "#",
    },
  },
];

const Aboutus = () => {
  return (
    <main id='about' className="bg-white text-gray-800">

      <section className="max-w-7xl mx-auto py-16 px-4 grid md:grid-cols-2 gap-10 items-center">
        <figure className="flex justify-center transform transition duration-700 hover:scale-105">
          <Image
            src="/images/about.png"
            alt="Team learning at VJ Academy"
            width={380}
            height={380}
            className="rounded-lg shadow-md"
            priority
          />
        </figure>

        <div>
          <h3 className="text-lg text-[#ee5a36] font-semibold uppercase tracking-wide">
            About VJ Academy
          </h3>
          <h1 className="text-3xl md:text-4xl font-bold mt-3 mb-5 leading-snug">
            Welcome to VJ Academy – Where IELTS Success Begins
          </h1>
          <p className="text-gray-600 mb-3 leading-relaxed">
            Since 2010, VJ Academy has been a trusted name in IELTS coaching and overseas education guidance. With a clear mission to empower students and professionals, we deliver world-class training, modern teaching methods, and personalized support. Our expert trainers and proven strategies have helped thousands achieve their dream band scores and unlock global opportunities.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our expert trainers, modern teaching methods, and proven strategies have helped thousands of learners secure high band scores and global opportunities.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-lg text-[#ee5a36] font-semibold uppercase tracking-wide">
              Our Mission
            </h3>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-5 leading-snug">
              Empowering Your Global Success Through IELTS Excellence
            </h2>
            <p className="text-gray-600 mb-3 leading-relaxed">
              At VJ Academy, our mission is to prepare students and professionals with the skills, strategies, and confidence required to excel in IELTS. We combine personalized mentoring, advanced study material, and innovative techniques to help learners achieve their goals of studying, working, or migrating abroad. We are committed to delivering high-quality language education that builds confidence, fluency, and long-term success.
            </p>
            <p className="text-gray-600 leading-relaxed">
              To provide high-quality language education and skill development that enables students to achieve their full potential in a competitive, globalized world.
            </p>
          </div>

          <figure className="flex justify-center transform transition duration-700 hover:scale-105">
            <Image
              src="/images/about1.png"
              alt="Our mission at VJ Academy"
              width={380}
              height={380}
              className="rounded-lg shadow-md"
            />
          </figure>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-4">
              <img src="/images/mission1.png" alt="Coaching" className="rounded-lg shadow-md w-full h-80 object-cover" />
              {/* <img src="/images/mission3.png" alt="Practice" className="rounded-lg shadow-md w-full h-40 object-cover" /> */}
            </div>
            <div className="grid gap-4">
              <img src="/images/mission2.png" alt="Coaching" className="rounded-lg shadow-md w-full h-40 object-cover" />
              <img src="/images/mission3.png" alt="Practice" className="rounded-lg shadow-md w-full h-40 object-cover" />
            </div>
          </div>

          <div>
            <h3 className="text-lg text-[#ee5a36] font-semibold mb-2">Our Mission</h3>
            <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-4">
              Your Pathway to IELTS Success
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              To be a leading global academy recognized for excellence in language training
              and international education, creating confident learners who break barriers,
              embrace opportunities, and shape a successful future in a connected world.
            </p>

            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start"><span className="text-xl mr-3">📝</span><p><span className="font-semibold">Registration:</span> Quick & hassle-free online admission process</p></li>
              <li className="flex items-start"><span className="text-xl mr-3">🎓</span><p><span className="font-semibold">Training:</span>  Expert IELTS coaching with flexible batch timings</p></li>
              <li className="flex items-start"><span className="text-xl mr-3">📑</span><p><span className="font-semibold">Mock Tests:</span> Practice under real exam-like conditions with feedback</p></li>
              <li className="flex items-start"><span className="text-xl mr-3">📅</span><p><span className="font-semibold">Test Day:</span> Smooth preparation for actual test experience</p></li>
              <li className="flex items-start"><span className="text-xl mr-3">📊</span><p><span className="font-semibold">Results:</span> Fast, accurate, and reliable score improvement tracking</p></li>
            </ul>

            <button className="mt-8 px-8 py-3 bg-[#ee5a36] text-white font-semibold rounded-lg shadow-md hover:bg-[#fc2e00] cursor-pointer transition transform hover:scale-105">
              Get Started Now
            </button>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-lg text-[#ee5a36] font-semibold uppercase tracking-wide">Our Team</h3>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Meet Our IELTS Experts</h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <motion.figure
                key={member.name}
                className="text-center border p-6 rounded-lg shadow-sm bg-white"
                whileHover={{ scale: 1.02 }}
              >
                <Image
                  src={member.img}
                  alt={`${member.name}, ${member.role}`}
                  width={250}
                  height={150}
                  className="mx-auto mb-4"
                />
                <figcaption>
                  <h4 className="font-semibold text-lg">{member.name}</h4>
                  <p className="text-sm text-gray-500 mb-3">{member.role}</p>
                  <div className="flex justify-center space-x-4 text-gray-500">
                    <motion.a whileHover={{ scale: 1.2, color: "#ee5a36" }} href={member.socials.facebook}><FaFacebookF /></motion.a>
                    <motion.a whileHover={{ scale: 1.2, color: "#ee5a36" }} href={member.socials.instagram}><FaInstagram /></motion.a>
                    <motion.a whileHover={{ scale: 1.2, color: "#ee5a36" }} href={member.socials.twitter}><FaTwitter /></motion.a>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
};

export default Aboutus;
