"use client"

import Navbar from "@/components/Navbar";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowRight, FiGithub, FiLinkedin, FiTwitter, FiMail } from "react-icons/fi";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import WorkExperience from "@/components/WorkExperience";
import MyProject from "@/components/MyProject";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 px-6 max-w-7xl mx-auto">
        <HeroSection />
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 px-6 bg-white">
        <AboutSection />
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 md:py-24 px-6 bg-gray-50">
        <MyProject />
      </section>


      {/* Work Experience Section */}
      <section id="work" className="py-16 md:py-24 px-6 bg-white" >
        <WorkExperience />
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 px-6 bg-white">
        <ContactSection />
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <a href="#" className="text-2xl font-bold text-white">
                SD
              </a>
              <p className="mt-2">
                © {new Date().getFullYear()} Sumangal Dey. All rights reserved.
              </p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition">
                <FiGithub className="text-xl" />
              </a>
              <a href="#" className="hover:text-white transition">
                <FiLinkedin className="text-xl" />
              </a>
              <a href="#" className="hover:text-white transition">
                <FiTwitter className="text-xl" />
              </a>
              <a href="#" className="hover:text-white transition">
                <FiMail className="text-xl" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}