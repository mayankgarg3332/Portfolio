"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useForm } from "react-hook-form";
import { Send, CheckCircle, AlertCircle, Mail, Phone, MapPin, Sparkles } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "contact@example.com",
    link: "mailto:contact@example.com",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+1 (555) 123-4567",
    link: "tel:+15551234567",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "New York, USA",
    link: "#",
    color: "from-orange-500 to-red-500",
  },
];

export default function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Form data:", data);
      setSubmitStatus("success");
      reset();
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 px-4 bg-white relative overflow-hidden"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-slate-100 rounded-full opacity-30 blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-80 h-80 bg-slate-100 rounded-full opacity-20 blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-block mb-4"
          >
            <div className="w-16 h-1 bg-slate-900 mx-auto" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 100 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-slate-900"
          >
            Get In Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Have a project in mind? Let's work together and bring your ideas to life!
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="lg:col-span-1 space-y-6"
          >
            {contactInfo.map((info, index) => (
              <motion.a
                key={info.title}
                href={info.link}
                initial={{ opacity: 0, x: -100, scale: 0.8, rotateY: -20 }}
                animate={inView ? { opacity: 1, x: 0, scale: 1, rotateY: 0 } : {}}
                transition={{
                  delay: 0.6 + index * 0.15,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 150,
                }}
                className="block group"
                whileHover={{ scale: 1.05, y: -8, rotateY: 5 }}
              >
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all">
                  <div className="flex items-start gap-4">
                    <motion.div
                      className={`p-3 rounded-lg bg-gradient-to-br ${info.color} text-white flex-shrink-0`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <info.icon className="w-6 h-6" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 mb-1">{info.title}</h3>
                      <p className="text-gray-600 text-sm group-hover:text-slate-900 transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.95, rotateX: 10 }}
            animate={inView ? { opacity: 1, x: 0, scale: 1, rotateX: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5, type: "spring", stiffness: 100 }}
            className="lg:col-span-2"
          >
            <motion.form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-slate-50 p-8 md:p-10 rounded-2xl border border-slate-200 shadow-lg space-y-6"
              initial={{ filter: "blur(10px)" }}
              animate={inView ? { filter: "blur(0px)" } : {}}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              {/* Name Field */}
              <motion.div
                initial={{ opacity: 0, y: 30, x: -20 }}
                animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
                transition={{ delay: 0.8, duration: 0.6, type: "spring" }}
                className="relative"
              >
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Your Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    {...register("name", { required: "Name is required" })}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-4 py-4 rounded-lg border-2 bg-white transition-all focus:outline-none focus:ring-2 ${
                      errors.name
                        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                        : focusedField === "name"
                        ? "border-slate-900 focus:border-slate-900 focus:ring-slate-200 shadow-lg"
                        : "border-gray-300 focus:border-slate-900 focus:ring-slate-200"
                    }`}
                    placeholder="John Doe"
                  />
                  {focusedField === "name" && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute -top-2 -right-2"
                    >
                      <Sparkles className="w-5 h-5 text-slate-900" />
                    </motion.div>
                  )}
                </div>
                <AnimatePresence>
                  {errors.name && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-2 text-red-500 text-sm flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4" />
                      {errors.name.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Email Field */}
              <motion.div
                initial={{ opacity: 0, y: 30, x: -20 }}
                animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
                transition={{ delay: 0.9, duration: 0.6, type: "spring" }}
                className="relative"
              >
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Your Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-4 py-4 rounded-lg border-2 bg-white transition-all focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                        : focusedField === "email"
                        ? "border-slate-900 focus:border-slate-900 focus:ring-slate-200 shadow-lg"
                        : "border-gray-300 focus:border-slate-900 focus:ring-slate-200"
                    }`}
                    placeholder="john@example.com"
                  />
                  {focusedField === "email" && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute -top-2 -right-2"
                    >
                      <Sparkles className="w-5 h-5 text-slate-900" />
                    </motion.div>
                  )}
                </div>
                <AnimatePresence>
                  {errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-2 text-red-500 text-sm flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4" />
                      {errors.email.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Subject Field */}
              <motion.div
                initial={{ opacity: 0, y: 30, x: -20 }}
                animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
                transition={{ delay: 1.0, duration: 0.6, type: "spring" }}
                className="relative"
              >
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Subject
                </label>
                <div className="relative">
                  <input
                    type="text"
                    {...register("subject", { required: "Subject is required" })}
                    onFocus={() => setFocusedField("subject")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-4 py-4 rounded-lg border-2 bg-white transition-all focus:outline-none focus:ring-2 ${
                      errors.subject
                        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                        : focusedField === "subject"
                        ? "border-slate-900 focus:border-slate-900 focus:ring-slate-200 shadow-lg"
                        : "border-gray-300 focus:border-slate-900 focus:ring-slate-200"
                    }`}
                    placeholder="Project Inquiry"
                  />
                  {focusedField === "subject" && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute -top-2 -right-2"
                    >
                      <Sparkles className="w-5 h-5 text-slate-900" />
                    </motion.div>
                  )}
                </div>
                <AnimatePresence>
                  {errors.subject && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-2 text-red-500 text-sm flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4" />
                      {errors.subject.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Message Field */}
              <motion.div
                initial={{ opacity: 0, y: 30, x: -20 }}
                animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
                transition={{ delay: 1.1, duration: 0.6, type: "spring" }}
                className="relative"
              >
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Your Message
                </label>
                <div className="relative">
                  <textarea
                    rows={6}
                    {...register("message", { required: "Message is required" })}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-4 py-4 rounded-lg border-2 bg-white transition-all focus:outline-none focus:ring-2 resize-none ${
                      errors.message
                        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                        : focusedField === "message"
                        ? "border-slate-900 focus:border-slate-900 focus:ring-slate-200 shadow-lg"
                        : "border-gray-300 focus:border-slate-900 focus:ring-slate-200"
                    }`}
                    placeholder="Tell me about your project..."
                  />
                  {focusedField === "message" && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute -top-2 -right-2"
                    >
                      <Sparkles className="w-5 h-5 text-slate-900" />
                    </motion.div>
                  )}
                </div>
                <AnimatePresence>
                  {errors.message && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-2 text-red-500 text-sm flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4" />
                      {errors.message.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-slate-900 text-white font-semibold rounded-lg shadow-lg hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 relative overflow-hidden group"
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: 1.2, duration: 0.6, type: "spring", stiffness: 150 }}
              >
                <motion.div
                  className="absolute inset-0 bg-slate-800"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                {isSubmitting ? (
                  <>
                    <motion.div
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full relative z-10"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <span className="relative z-10">Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 relative z-10" />
                    <span className="relative z-10">Send Message</span>
                  </>
                )}
              </motion.button>

              {/* Success/Error Message */}
              <AnimatePresence>
                {submitStatus && (
                  <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.9 }}
                    className={`p-4 rounded-lg flex items-center gap-3 ${
                      submitStatus === "success"
                        ? "bg-green-50 text-green-700 border-2 border-green-200"
                        : "bg-red-50 text-red-700 border-2 border-red-200"
                    }`}
                  >
                    {submitStatus === "success" ? (
                      <>
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200 }}
                        >
                          <CheckCircle className="w-5 h-5" />
                        </motion.div>
                        <span>Message sent successfully! I'll get back to you soon.</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-5 h-5" />
                        <span>Something went wrong. Please try again.</span>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
