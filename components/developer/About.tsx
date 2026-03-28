"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { slideIn, slideInRight } from "@/utils/animations";
import Image from "next/image";

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 px-4 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-900"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            variants={slideIn}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <motion.p
              initial={{ opacity: 0, x: -100, filter: "blur(10px)" }}
              animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
              transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
              className="text-lg text-gray-600 leading-relaxed"
            >
              I'm a passionate full-stack developer with over 5 years of
              experience building modern web applications. I specialize in
              creating responsive, performant, and user-friendly experiences.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -100, filter: "blur(10px)" }}
              animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              className="text-lg text-gray-600 leading-relaxed"
            >
              My expertise includes React, Next.js, Node.js, and cloud
              technologies. I'm always eager to learn new technologies and
              tackle challenging problems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -100, scale: 0.8 }}
              animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.6, type: "spring", stiffness: 150 }}
              className="grid grid-cols-2 gap-4 mt-8"
            >
              <motion.div
                className="p-4 bg-slate-50 rounded-lg border border-slate-200"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.h3
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                  className="text-2xl font-bold text-slate-900 mb-1"
                >
                  50+
                </motion.h3>
                <p className="text-gray-600">Projects Completed</p>
              </motion.div>
              <motion.div
                className="p-4 bg-slate-50 rounded-lg border border-slate-200"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.h3
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
                  className="text-2xl font-bold text-slate-900 mb-1"
                >
                  5+
                </motion.h3>
                <p className="text-gray-600">Years Experience</p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 100, rotate: -5, scale: 0.9 }}
            animate={inView ? { opacity: 1, x: 0, rotate: 0, scale: 1 } : {}}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="relative"
          >
            <motion.div
              className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ duration: 0.3, type: "spring" }}
            >
              <div className="absolute inset-0 bg-slate-100" />
              <Image
                src="/about.png"
                alt="About me"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

