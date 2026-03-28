"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";

export default function DownloadCVButton() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/cv-image.jpg";
    link.download = "CV.jpg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.button
      onClick={handleDownload}
      className="px-6 py-3 bg-slate-900 text-white font-semibold rounded-lg shadow-lg hover:bg-slate-800 transition-colors"
      whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(15, 23, 42, 0.3)" }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
    >
      <span className="flex items-center gap-2">
        <motion.span
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Download className="w-5 h-5" />
        </motion.span>
        Download CV
      </span>
    </motion.button>
  );
}

