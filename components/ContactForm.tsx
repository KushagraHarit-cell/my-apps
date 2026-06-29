"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    budget: "₹25k - ₹50k",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const budgets = ["< ₹25k", "₹25k - ₹50k", "₹50k - ₹1L", "₹1L+"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill in all fields.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "An error occurred while sending your message.");
      }

      setStatus("success");
      setFormData({ name: "", email: "", budget: "₹25k - ₹50k", message: "" });
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "Unable to send message. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-8 rounded-2xl bento-card text-center flex flex-col items-center gap-4"
          >
            <div className="h-16 w-16 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400">
              <CheckCircle className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-bold text-white">Message Sent Successfully!</h3>
            <p className="text-zinc-400 max-w-md">
              Thank you for reaching out. I'll review your project details and get back to you within 24 hours.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-4 px-6 py-2.5 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-colors"
            >
              Send Another Message
            </button>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3 text-sm"
              >
                <AlertCircle className="h-5 w-5 shrink-0" />
                <span>{errorMessage}</span>
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.02] border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.04] transition-all duration-300"
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.02] border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.04] transition-all duration-300"
                  required
                />
              </div>
            </div>

            {/* Budget */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Estimated Project Budget
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {budgets.map((b) => {
                  const isSelected = formData.budget === b;
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setFormData({ ...formData, budget: b })}
                      className={`py-3 rounded-xl border text-sm font-medium transition-all duration-300 ${
                        isSelected
                          ? "bg-purple-500/10 border-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                          : "bg-white/[0.02] border-white/10 text-zinc-400 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {b}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label htmlFor="message" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Project Details
              </label>
              <textarea
                id="message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your product goals, required timeline, features, etc..."
                className="w-full px-4 py-3.5 rounded-xl bg-white/[0.02] border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.04] transition-all duration-300 resize-none"
                required
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-4 rounded-xl bg-white text-black font-semibold flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group cursor-pointer"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Submitting Inquiry...</span>
                </>
              ) : (
                <>
                  <span>Send Project Inquiry</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
