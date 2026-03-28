"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { staggerContainer, scaleStaggerItem } from "@/utils/animations";

const skills = [
  { name: "React", level: 90, color: "bg-slate-900" },
  { name: "Next.js", level: 85, color: "bg-slate-800" },
  { name: "TypeScript", level: 88, color: "bg-slate-900" },
  { name: "Node.js", level: 82, color: "bg-slate-700" },
  { name: "Tailwind CSS", level: 90, color: "bg-slate-900" },
  { name: "MongoDB", level: 75, color: "bg-slate-800" },
  { name: "PostgreSQL", level: 80, color: "bg-slate-700" },
  { name: "AWS", level: 70, color: "bg-slate-800" },
];

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="skills"
      ref={ref}
      className="py-20 px-4 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-900"
        >
          Skills & Technologies
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50, scale: 0.8, rotateX: -15 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : {}}
              transition={{
                delay: index * 0.1,
                duration: 0.6,
                type: "spring",
                stiffness: 150,
              }}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
              whileHover={{ scale: 1.05, y: -8, rotateY: 5 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <motion.div
                className="flex items-center justify-between mb-4"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                <h3 className="text-xl font-semibold text-gray-800">
                  {skill.name}
                </h3>
                <motion.span
                  className="text-sm font-bold text-gray-600"
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: index * 0.1 + 0.5, type: "spring" }}
                >
                  {skill.level}%
                </motion.span>
              </motion.div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <motion.div
                  className={`h-full ${skill.color} rounded-full`}
                  initial={{ width: 0, scaleX: 0 }}
                  animate={inView ? { width: `${skill.level}%`, scaleX: 1 } : { width: 0, scaleX: 0 }}
                  transition={{
                    duration: 1.2,
                    delay: index * 0.1 + 0.3,
                    ease: [0.6, -0.05, 0.01, 0.99],
                  }}
                  style={{ transformOrigin: "left" }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

