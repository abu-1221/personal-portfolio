"use client";

import dynamic from "next/dynamic";
import Hero from "@/components/Hero";

// Below-the-fold sections are split into their own chunks so the first load
// does not evaluate every animation and section up front. They are still
// server-rendered, so the exported HTML keeps its content.
const About = dynamic(() => import("@/components/About"));
const Projects = dynamic(() => import("@/components/Projects"));
const Skills = dynamic(() => import("@/components/Skills"));
const Timeline = dynamic(() => import("@/components/Timeline"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const Blog = dynamic(() => import("@/components/Blog"));
const Dock = dynamic(() => import("@/components/Dock"));
const Contact = dynamic(() => import("@/components/Contact"));

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen text-white">
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Timeline />
      <Testimonials />
      <Blog />
      <Dock />
      <Contact />
    </main>
  );
}
