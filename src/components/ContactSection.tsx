import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", business: "", details: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const response = await fetch('http://localhost:5005/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setStatus("success");
      setFormData({ name: "", email: "", phone: "", business: "", details: "" });
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  const inputClass =
    "w-full px-5 py-3.5 rounded-lg bg-input border-transparent text-foreground text-sm placeholder:text-muted-foreground transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50";

  return (
    <section id="contact" className="relative py-24 lg:py-32 section-dark">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-2 block">
            WANT TO SEE OUR LATEST PROJECTS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-12">
            Request For Our Latest Project<br/>Related To Your Business
          </h2>

          {/* ── Success State ── */}
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center"
              >
                {/* Animated check */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                  className="w-14 h-14 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center mx-auto mb-6"
                >
                  <svg className="w-6 h-6 text-foreground/80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </motion.div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                  Message Sent!
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-7">
                  Your message has been sent successfully. We will get back to you soon.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-[12px] text-muted-foreground hover:text-foreground transition-colors duration-200 underline underline-offset-4 decoration-muted-foreground/30"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              /* ── Form ── */
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="text-left max-w-3xl mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-foreground mb-2">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Enter Name"
                      value={formData.name}
                      onChange={handleChange}
                      className={inputClass}
                      disabled={status === "loading"}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-foreground mb-2">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="Enter Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClass}
                      disabled={status === "loading"}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-foreground mb-2">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="Enter Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className={inputClass}
                      disabled={status === "loading"}
                    />
                  </div>

                  {/* Business Name */}
                  <div>
                    <label htmlFor="business" className="block text-sm font-bold text-foreground mb-2">
                      Business Name
                    </label>
                    <input
                      id="business"
                      type="text"
                      required
                      placeholder="Enter Subject"
                      value={formData.business}
                      onChange={handleChange}
                      className={inputClass}
                      disabled={status === "loading"}
                    />
                  </div>
                </div>

                {/* Project Details */}
                <div className="mb-8">
                  <label htmlFor="details" className="block text-sm font-bold text-foreground mb-2">
                    Enter Message
                  </label>
                  <textarea
                    id="details"
                    rows={6}
                    required
                    placeholder="Enter message"
                    value={formData.details}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                    disabled={status === "loading"}
                  />
                </div>

                {/* Error message */}
                <AnimatePresence>
                  {status === "error" && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-[12px] text-red-400/80 bg-red-500/5 border border-red-500/10 rounded-lg px-4 py-2.5"
                    >
                      {errorMsg || "Something went wrong. Please try again."}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <div className="text-center">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center justify-center px-10 py-4 rounded bg-primary text-primary-foreground font-bold tracking-wider text-[14px] uppercase transition-all duration-300 hover:bg-primary/90 shadow-lg shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <AnimatePresence mode="wait">
                      {status === "loading" ? (
                        <motion.span
                          key="loading"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center justify-center gap-2"
                        >
                          <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                          </svg>
                          Sending…
                        </motion.span>
                      ) : (
                        <motion.span
                          key="idle"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          Request For Project
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
