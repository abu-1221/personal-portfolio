"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Project Data with Media & Layout Configuration
type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  techStack: string[];
  status: "Live" | "Private" | "Academic";
  link?: string;
  color: string;
  hoverColor: string;
  span: string;
  mediaUrl?: string;
  demoUrl?: string;
  caseStudy?: string;
};

const GRADIENTS = [
  { color: "from-blue-600/20 to-cyan-500/20", hoverColor: "group-hover:from-blue-600/40 group-hover:to-cyan-500/40" },
  { color: "from-purple-600/20 to-pink-500/20", hoverColor: "group-hover:from-purple-600/40 group-hover:to-pink-500/40" },
  { color: "from-green-600/20 to-teal-500/20", hoverColor: "group-hover:from-green-600/40 group-hover:to-teal-500/40" },
  { color: "from-orange-500/20 to-red-500/20", hoverColor: "group-hover:from-orange-500/40 group-hover:to-red-500/40" },
  { color: "from-indigo-600/20 to-purple-500/20", hoverColor: "group-hover:from-indigo-600/40 group-hover:to-purple-500/40" },
  { color: "from-pink-600/20 to-rose-500/20", hoverColor: "group-hover:from-pink-600/40 group-hover:to-rose-500/40" },
];

const BASE = "/personal-portfolio/img/";

const RAW_PROJECTS: Omit<Project, "color" | "hoverColor" | "span">[] = [
  {
    id: "sacdc-institute",
    title: "SACDC Institute",
    category: "Institute ERP • Live",
    description: "An institute management system in daily production use: admissions, batches, fee slots with due-date countdowns, live attendance, Excel exports, reports and an offline Android app.",
    longDescription: "My biggest build and the one I am proudest of: a full institute management system that runs SACDC Institute every day. Admissions and batches, fee slots with due-date countdowns, live attendance, Excel exports, Power BI-style reports and an Android app that keeps working offline. From this project I started I-TECH, my software studio.",
    techStack: ["React + TypeScript", "Node / Express", "Prisma", "Neon Postgres", "Android APK", "Offline mode"],
    status: "Live",
    link: "https://sacdc-academy.vercel.app/",
    mediaUrl: BASE + "sacdc.jpg",
    demoUrl: BASE + "sacdc.jpg",
    caseStudy: "https://github.com/abu-1221/sacdc-institute-system",
  },
  {
    id: "jmc-edu",
    title: "JMC EDU",
    category: "College ERP • Live",
    description: "College attendance and marks ERP with its own UI, on web and Android.",
    longDescription: "An attendance and marks ERP built for Jamal Mohamed College with its own UI: role-based logins for staff, students and parents, attendance, marks entry and reports, shipped on web and as an Android APK.",
    techStack: ["Web", "APK", "ERP", "Postgres"],
    status: "Live",
    link: "https://edutrack-two-mauve.vercel.app",
    mediaUrl: BASE + "jmcedu.jpg",
    demoUrl: BASE + "jmcedu.jpg",
    caseStudy: "https://github.com/abu-1221/jmc-edu-erp",
  },
  {
    id: "jmc-test",
    title: "JMC Test / PlacementIQ",
    category: "Assessment portal • Live",
    description: "Placement assessment portal built in ten iterations for the college placement cell.",
    longDescription: "A placement assessment portal for the college placement cell: MCQ tests, server-side scoring, analytics and certificates. I built it in ten full iterations, each one a rebuild that added what the previous version taught me.",
    techStack: ["Tests", "Analytics", "Certificates", "Vercel"],
    status: "Live",
    link: "https://jmc-v8.vercel.app/",
    mediaUrl: BASE + "jmctest.jpg",
    demoUrl: BASE + "jmctest.jpg",
  },
  {
    id: "vidai",
    title: "Vidai",
    category: "Exam practice • Live",
    description: "Give it a past paper, answer it yourself, and it marks you: the right answer with the reason for every option, then a per-topic report of what to revise. Tamil and English.",
    longDescription: "An exam practice trainer for your own question papers. Paste the paper or photograph it, answer it yourself, and Vidai marks it: the correct answer, the reason each other option is wrong, and a per-topic report of what to revise. It runs in Tamil and English, and it is a static site with no server, so the paper and your answers stay in your browser.",
    techStack: ["Static site", "Tamil + English", "Browser only"],
    status: "Live",
    link: "https://abu-1221.github.io/vidai/",
    mediaUrl: BASE + "vidai-card.jpg",
    demoUrl: BASE + "vidai-card.jpg",
    caseStudy: "https://github.com/abu-1221/vidai",
  },
  {
    id: "jmc-campus-3d",
    title: "JMC Campus 3D",
    category: "3D • Live",
    description: "A realistic, walkable 3D map of the college campus with cinema mode, tours and day or night.",
    longDescription: "A Street-View-style interactive 3D map of the college campus. You can walk the grounds, follow guided tours, switch between day and night, and watch a cinema mode that flies through the campus. Ships as a website and an Android APK.",
    techStack: ["Three.js", "Web", "APK", "3D"],
    status: "Live",
    link: "https://jmc-campus-3d.vercel.app/",
    mediaUrl: BASE + "campus.jpg",
    demoUrl: BASE + "campus.jpg",
  },
  {
    id: "bdu-school",
    title: "BDU School of Management",
    category: "EDU portal • Live",
    description: "EDU portal for a university management school: attendance, modules, role-based logins.",
    longDescription: "An EDU portal for a university management school: attendance, modules, staff and student logins with role-based access, and an Android APK alongside the web app.",
    techStack: ["Web", "APK", "Role-based access"],
    status: "Live",
    link: "https://bdu-school.vercel.app",
    mediaUrl: BASE + "bdu.jpg",
    demoUrl: BASE + "bdu.jpg",
  },
  {
    id: "apv",
    title: "APV",
    category: "Service app • Live",
    description: "Writing-service app: students send requests, pay by UPI, track orders; one admin console.",
    longDescription: "A writing-service app: students send requests, pay by UPI and track their orders, while the owner manages everything from one admin console.",
    techStack: ["Next.js", "Neon", "Cloudinary", "UPI"],
    status: "Live",
    link: "https://pv-gray-phi.vercel.app",
    mediaUrl: BASE + "apv.jpg",
    demoUrl: BASE + "apv.jpg",
  },
  {
    id: "flower-erp",
    title: "Flower ERP",
    category: "Business ERP • Live",
    description: "Flower-shop ERP: products, customers, employees, billing and branches.",
    longDescription: "An ERP for a flower business: products, customers, employees, billing and branch handling, with a Node and Postgres backend deployed on Vercel.",
    techStack: ["Node", "Postgres", "Vercel"],
    status: "Live",
    link: "https://frontend-blue-one-61.vercel.app",
    mediaUrl: BASE + "flower.jpg",
    demoUrl: BASE + "flower.jpg",
  },
  {
    id: "dayleft",
    title: "DayLeft",
    category: "Budget app • Live",
    description: "Daily budget app: monthly income minus bills, divided by 30, shows what is left today. Offline PWA + APK.",
    longDescription: "A daily budget app: take the monthly income, subtract the bills, divide what is left by 30, and you see what you can spend today. Works offline as a PWA and as an Android APK on GitHub Pages.",
    techStack: ["PWA", "GitHub Pages", "APK"],
    status: "Live",
    link: "https://abu-1221.github.io/dayleft/",
    mediaUrl: BASE + "dayleft.jpg",
    demoUrl: BASE + "dayleft.jpg",
  },
  {
    id: "karpom-tamil",
    title: "Karpom Tamil",
    category: "Learning PWA • Live",
    description: "Swipe cards for learning Tamil for TNPSC, installable and offline.",
    longDescription: "Reels-style swipe cards for learning Tamil, built for TNPSC aspirants. Installable, works offline, and quick to pick up between study sessions.",
    techStack: ["PWA", "Tamil", "Vercel"],
    status: "Live",
    link: "https://karpom-tamil.vercel.app",
    mediaUrl: BASE + "karpom.jpg",
    demoUrl: BASE + "karpom.jpg",
  },
  {
    id: "free-video-studio",
    title: "Free Video Studio",
    category: "Media tool • Live",
    description: "Trim, join, caption and voice over videos on the phone, with a free Colab flow for AI captions.",
    longDescription: "A CapCut-style web app for the phone: trim, join, add captions and record a voice over, with a free Colab flow that does the AI captions without paying for an API.",
    techStack: ["Web", "Colab", "APK", "Free"],
    status: "Live",
    link: "https://ai-video-editor-hazel.vercel.app",
    mediaUrl: BASE + "video.jpg",
    demoUrl: BASE + "video.jpg",
  },
  {
    id: "kaipor",
    title: "KAIPOR International",
    category: "Client work • Live",
    description: "A cinematic site for a martial arts federation, delivered for a client.",
    longDescription: "A cinematic website for a martial arts federation, built for a client and delivered on Cloudflare Pages: scroll animation, galleries and event pages.",
    techStack: ["Client work", "Cloudflare Pages", "Design"],
    status: "Live",
    link: "https://kaipor-international.pages.dev",
    mediaUrl: BASE + "kaipor.jpg",
    demoUrl: BASE + "kaipor.jpg",
  },
  {
    id: "i-tech",
    title: "I-TECH",
    category: "Studio site • Live",
    description: "The site for my software studio, listing ten software types and the services behind them.",
    longDescription: "The site for I-TECH, my software studio: ten software types (ERP, CRM, POS, LMS and more) and the services behind them, for institutes and businesses.",
    techStack: ["Cloudflare Pages", "Design"],
    status: "Live",
    link: "https://auvori-studio.pages.dev/",
    mediaUrl: BASE + "itech.jpg",
    demoUrl: BASE + "itech.jpg",
  },
  {
    id: "nexedu",
    title: "NexEdu",
    category: "Learning platform",
    description: "Online course and test platform with courses, tests, uploads and an owner console.",
    longDescription: "An online course and test platform: courses with lessons and uploads, tests, learner progress and an owner console to run it all.",
    techStack: ["Full-stack", "LMS"],
    status: "Private",
    mediaUrl: BASE + "nexedu.jpg",
    demoUrl: BASE + "nexedu.jpg",
  },
  {
    id: "bloodlink",
    title: "BloodLink",
    category: "Blood donor finder",
    description: "Blood donor finder: search by group and city, donor match, requests, admin and dashboard. Five themes.",
    longDescription: "A blood donor finder: search donors by blood group and city, match a request to donors, track requests, plus an admin area and dashboard. Five themes to choose from.",
    techStack: ["Flask", "MySQL", "Dashboard"],
    status: "Private",
    mediaUrl: BASE + "bloodlink.jpg",
    demoUrl: BASE + "bloodlink.jpg",
  },
  {
    id: "school-management-system",
    title: "School Management System",
    category: "School ERP",
    description: "Laravel school portal: report cards, hostels, fees, timetables, six roles.",
    longDescription: "A Laravel school portal covering report cards, hostels, fees and timetables, with six different roles from student to administrator.",
    techStack: ["Laravel", "MySQL", "Six roles"],
    status: "Private",
    mediaUrl: BASE + "school-management.jpg",
    demoUrl: BASE + "school-management.jpg",
  },
  {
    id: "kulfi-business-app",
    title: "Kulfi Business App",
    category: "Business app",
    description: "Kulfi business web app with sales, inventory and reports, fully redesigned UI, 31 tests passing.",
    longDescription: "A kulfi business web app with sales, inventory and reports. I rebuilt the whole interface and put it under tests, with 31 tests passing.",
    techStack: ["Django", "Tests", "Inventory"],
    status: "Private",
    mediaUrl: BASE + "kulfi.jpg",
    demoUrl: BASE + "kulfi.jpg",
  },
  {
    id: "image-preprocessing-lab",
    title: "Image Preprocessing Lab",
    category: "Image processing",
    description: "Client-side app applying 13 image techniques from my college paper, with metrics and report export.",
    longDescription: "A client-side app that applies 13 image preprocessing techniques from my college paper, shows the metrics for each result and exports a report.",
    techStack: ["TypeScript", "Image processing"],
    status: "Private",
    mediaUrl: BASE + "image-lab.jpg",
    demoUrl: BASE + "image-lab.jpg",
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    category: "Android app",
    description: "Android expense app for my family: UPI/cash split, receipt OCR, reminders, sheet sync.",
    longDescription: "An Android expense app built for my family: it splits UPI and cash spending, reads receipts with OCR, reminds about recurring bills and syncs to a sheet.",
    techStack: ["Kotlin", "Compose", "Room"],
    status: "Private",
    mediaUrl: BASE + "expense-tracker.jpg",
    demoUrl: BASE + "expense-tracker.jpg",
  },
  {
    id: "iot-project",
    title: "IoT Smart Automation",
    category: "IoT • Hardware",
    description: "ESP32-based smart automation system with radiation sensors.",
    longDescription: "Developed an ESP32-based system using radiation sensors to automate lighting and fan control based on human presence. This IoT project demonstrates practical application of embedded systems and sensor integration for smart home automation.",
    techStack: ["ESP32", "Sensors", "IoT", "Arduino"],
    status: "Academic",
    mediaUrl: BASE + "iot-project.jpg",
    demoUrl: BASE + "iot-project.jpg",
  },
  {
    id: "dtp-design",
    title: "DTP & Book Design",
    category: "Desktop Publishing",
    description: "Professional book covers and certificates using CorelDraw.",
    longDescription: "Designed professional book front pages and certificates using CorelDraw with expertise in both Tamil and English fonts. Demonstrated skills in typography, layout design, and print-ready output preparation.",
    techStack: ["CorelDraw", "Typography", "Tamil Fonts", "Print Design"],
    status: "Academic",
    mediaUrl: BASE + "dtp-design.jpg",
    demoUrl: BASE + "dtp-design.jpg",
  },
  {
    id: "tally-project",
    title: "Tally Stock Management",
    category: "Accounting Software",
    description: "Stock and inventory management using Tally Prime.",
    longDescription: "Implemented comprehensive stock and inventory management solutions using Tally Prime. Managed inventory tracking, stock valuation, and automated reporting for efficient business operations.",
    techStack: ["Tally Prime", "Tally ERP 9", "Inventory"],
    status: "Academic",
    mediaUrl: BASE + "tally-project.jpg",
    demoUrl: BASE + "tally-project.jpg",
  },
  {
    id: "ms-word-project",
    title: "Advertisement Design",
    category: "MS Office",
    description: "Professional advertisement design with alignment and formatting.",
    longDescription: "Created professional advertisement designs using MS Word with focus on precise alignment and formatting techniques. Demonstrated expertise in document layout, typography, and visual hierarchy.",
    techStack: ["MS Word", "Typography", "Layout"],
    status: "Academic",
    mediaUrl: BASE + "ms-word-project.jpg",
    demoUrl: BASE + "ms-word-project.jpg",
  },
  {
    id: "ppt-project",
    title: "Road Safety Awareness",
    category: "Presentation Design",
    description: "Engaging PowerPoint presentation on road safety.",
    longDescription: "Developed an informative and visually engaging Road Safety Awareness Presentation using MS PowerPoint. Applied design principles to create impactful slides with animations and transitions.",
    techStack: ["MS PowerPoint", "Animation", "Visual Design"],
    status: "Academic",
    mediaUrl: BASE + "ppt-project.jpg",
    demoUrl: BASE + "ppt-project.jpg",
  },
  {
    id: "uiux-internship",
    title: "AI Powered Tech Development",
    category: "UI & UX Design",
    description: "Internship project focused on modern UI/UX design.",
    longDescription: "Completed an internship in AI Powered Tech Development with focus on UI & UX Design. Learned modern design principles, user research methodologies, and prototyping techniques for creating intuitive digital interfaces.",
    techStack: ["UI Design", "UX Research", "Prototyping"],
    status: "Academic",
    mediaUrl: BASE + "uiux-internship.jpg",
    demoUrl: BASE + "uiux-internship.jpg",
  },
];

const projects: Project[] = RAW_PROJECTS.map((p, i) => ({
  ...p,
  ...GRADIENTS[i % GRADIENTS.length],
  span:
    i === 0
      ? "md:col-span-2 md:row-span-2"
      : i === 1
      ? "md:col-span-1 md:row-span-2"
      : "md:col-span-1 md:row-span-1",
}));

const INITIAL_VISIBLE_COUNT = 25;

export default function Projects() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // A tap must land inside the project: open at the top and hold the page still.
  useEffect(() => {
    if (!selectedId) return;
    const el = modalRef.current;
    if (el) el.scrollTop = 0;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [selectedId]);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const selectedProject = projects.find((p) => p.id === selectedId);
  const visibleProjects = projects.slice(0, visibleCount);
  const hasMore = visibleCount < projects.length;

  return (
    <section className="relative z-20 bg-[#0a0a0a] min-h-screen py-32 px-4 md:px-12 overflow-hidden" id="projects">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-purple-600/10 rounded-full blur-[60px] md:blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-blue-600/10 rounded-full blur-[50px] md:blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Projects <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-400">Handled</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
             {projects.length} projects, from institute ERPs running in production to Android apps,
             3D campus maps and client websites. Tap any card for the details; private builds are not
             public, ask me for a demo.
          </p>
          <div className="flex flex-wrap gap-4 mt-6 text-sm font-mono">
            <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-300">Live: 13</span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">Private: 6</span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">Academic & design: 6</span>
          </div>
        </motion.div>

        {/* Bento Grid Layout */}
        <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]"
        >
            <AnimatePresence mode="popLayout">
                {visibleProjects.map((project) => (
                    <motion.div
                        key={project.id}
                        onClick={() => setSelectedId(project.id)}
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                        viewport={{ once: true }}
                        className={`group relative rounded-3xl overflow-hidden cursor-pointer border border-white/10 bg-white/5 backdrop-blur-md ${project.span}`}
                        whileHover={{ scale: 1.015 }}
                    >
                        {/* Media Background */}
                        {project.mediaUrl ? (
                            <img
                                src={project.mediaUrl}
                                alt={project.title}
                                loading="lazy"
                                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-all duration-700 group-hover:scale-110"
                            />
                        ) : (
                            <div className={`absolute inset-0 bg-linear-to-br ${project.color}`} />
                        )}

                        {/* Gradient Overlay */}
                        <div className={`absolute inset-0 bg-linear-to-br ${project.color} ${project.hoverColor} transition-all duration-500 opacity-60 group-hover:opacity-80 mix-blend-overlay`} />

                        {/* Darkener */}
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />

                        <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                            <div className="flex justify-between items-start gap-2">
                                 <span className="inline-block px-3 py-1 rounded-full bg-black/40 border border-white/10 text-xs font-mono text-blue-300 backdrop-blur-md">
                                    {project.category}
                                 </span>
                                 <span
                                   className={`inline-block px-3 py-1 rounded-full text-[12px] font-mono uppercase tracking-wider backdrop-blur-md border ${
                                     project.status === "Live"
                                       ? "bg-green-500/15 border-green-500/30 text-green-300"
                                       : "bg-black/40 border-white/10 text-gray-300"
                                   }`}
                                 >
                                   {project.status}
                                 </span>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2 leading-tight group-hover:translate-x-1 transition-transform drop-shadow-lg">{project.title}</h3>
                                <p className="text-gray-200 text-sm line-clamp-3 leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity drop-shadow-md">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                                    {project.techStack.slice(0, 3).map(t => (
                                        <span key={t} className="text-[12px] uppercase tracking-wider text-white/80 bg-black/40 px-2 py-1 rounded backdrop-blur-sm border border-white/5">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </motion.div>

        {/* Pagination Buttons */}
        <motion.div layout className="flex justify-center mt-12">
            {hasMore ? (
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setVisibleCount(prev => prev + 6)}
                    className="px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors backdrop-blur-md flex items-center gap-2 group"
                >
                    View More Projects ({projects.length - visibleCount} more)
                    <svg className="w-4 h-4 group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </motion.button>
            ) : projects.length > INITIAL_VISIBLE_COUNT && (
                 <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                        const projectsSection = document.getElementById('projects');
                        if (projectsSection) {
                            projectsSection.scrollIntoView({ behavior: 'smooth' });
                        }
                        setVisibleCount(INITIAL_VISIBLE_COUNT);
                    }}
                    className="px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors backdrop-blur-md flex items-center gap-2 group"
                 >
                    Show Less
                    <svg className="w-4 h-4 group-hover:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                 </motion.button>
            )}
        </motion.div>

        {/* Enhanced Modal */}
        {mounted && createPortal(
        <AnimatePresence>
            {selectedId && selectedProject && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedId(null)}
                        className="fixed inset-0 bg-black/80 backdrop-blur-xl z-60"
                    />
                    <div className="fixed inset-0 flex items-start md:items-center justify-center z-70 pointer-events-auto p-3 pt-4 md:p-8">
                        <motion.div
                           ref={modalRef}
                           initial={{ opacity: 0, scale: 0.985 }}
                           animate={{ opacity: 1, scale: 1 }}
                           exit={{ opacity: 0, scale: 0.985 }}
                           transition={{ duration: 0.16, ease: "easeOut" }}
                           className="bg-[#121212] w-full max-w-4xl max-h-[92dvh] md:max-h-[90vh] overflow-y-auto rounded-4xl border border-white/10 shadow-2xl relative scrollbar-hide"
                        >
                           <button
                                onClick={() => setSelectedId(null)}
                                className="absolute top-6 right-6 z-20 p-2 bg-black/50 hover:bg-black/80 rounded-full text-white/70 hover:text-white transition-colors border border-white/10"
                                aria-label="Close"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                           </button>

                           <div className="flex flex-col md:flex-row h-full">
                                {/* Visual Side */}
                                <div className={`hidden md:flex md:w-2/5 md:min-h-[300px] relative overflow-hidden flex-col justify-end p-8`}>
                                    {selectedProject.demoUrl || selectedProject.mediaUrl ? (
                                        <img
                                            src={selectedProject.demoUrl || selectedProject.mediaUrl}
                                            alt={selectedProject.title}
                                            loading="lazy"
                                            decoding="async"
                                            className="absolute inset-0 w-full h-full object-cover opacity-80"
                                        />
                                    ) : (
                                        <div className={`absolute inset-0 bg-linear-to-br ${selectedProject.color}`} />
                                    )}
                                   <div className={`absolute inset-0 bg-linear-to-b ${selectedProject.color} mix-blend-overlay opacity-80`} />
                                   <div className="absolute inset-0 bg-black/20" />

                                   <motion.span
                                     initial={{ opacity: 0, y: 10 }}
                                     animate={{ opacity: 1, y: 0 }}
                                     transition={{ delay: 0.2 }}
                                     className="relative z-10 inline-block px-3 py-1 rounded-full bg-black/40 text-xs font-mono text-white mb-4 w-fit border border-white/10 backdrop-blur-md"
                                   >
                                     {selectedProject.category}
                                   </motion.span>
                                   <motion.h3
                                     initial={{ opacity: 0, y: 10 }}
                                     animate={{ opacity: 1, y: 0 }}
                                     transition={{ delay: 0.3 }}
                                     className="relative z-10 text-4xl font-bold text-white leading-none tracking-tight drop-shadow-xl"
                                   >
                                     {selectedProject.title}
                                   </motion.h3>
                                </div>

                                {/* Content Side */}
                                <div className="w-full md:w-3/5 p-6 pt-5 md:p-12 bg-[#121212]">
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        <div className="md:hidden mb-6 pr-12">
                                            <span className="inline-block px-3 py-1 rounded-full bg-white/5 text-xs font-mono text-blue-300 mb-3 border border-white/10">
                                                {selectedProject.category}
                                            </span>
                                            <h2 className="text-3xl font-bold text-white leading-tight tracking-tight">{selectedProject.title}</h2>
                                        </div>
                                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">About the project</h3>
                                        <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                                            {selectedProject.longDescription}
                                        </p>

                                        <div className="mb-10">
                                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Technologies & Tools</h3>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedProject.techStack.map((tech, i) => (
                                                    <motion.span
                                                        key={tech}
                                                        initial={{ opacity: 0, scale: 0.9 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        transition={{ delay: 0.05 + (i * 0.02) }}
                                                        className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm text-gray-200 border border-white/5 transition-colors cursor-default"
                                                    >
                                                        {tech}
                                                    </motion.span>
                                                ))}
                                            </div>
                                        </div>

                                        {selectedProject.link ? (
                                          <a
                                            href={selectedProject.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors"
                                          >
                                            Open live site
                                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                              <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </a>
                                        ) : (
                                          <div>
                                            <p className="text-sm text-gray-500 mb-3">
                                              {selectedProject.status === "Private"
                                                ? "Private build. Ask me for a demo."
                                                : "Academic and design work, shown on request."}
                                            </p>
                                            <a
                                              href="mailto:siddique2k6@gmail.com?subject=Project%20enquiry%20-%20from%20your%20portfolio"
                                              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors"
                                            >
                                              {selectedProject.status === "Private" ? "Ask for a demo" : "Ask about this work"}
                                              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                                <path d="M4 6h16v12H4z" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
                                              </svg>
                                            </a>
                                          </div>
                                        )}
                                        {selectedProject.caseStudy && (
                                          <a
                                            href={selectedProject.caseStudy}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-6 py-3 mt-3 bg-white/5 border border-white/10 text-white rounded-full font-bold hover:bg-white/10 transition-colors"
                                          >
                                            Read the case study
                                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                              <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                          </a>
                                        )}
                                    </motion.div>
                                </div>
                           </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>, document.body)}
      </div>
    </section>
  );
}
