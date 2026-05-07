import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BookAppointment = () => {
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    phone: "", 
    service: "", 
    date: "",
    time: "",
    details: "" 
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      const response = await fetch('http://localhost:5005/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit appointment request');
      }

      setStatus("success");
      setFormData({ name: "", email: "", phone: "", service: "", date: "", time: "", details: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const inputClass = "w-full px-5 py-3.5 rounded-lg bg-input border-transparent text-foreground text-sm placeholder:text-muted-foreground transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground font-heading">Book an Appointment</h1>
            <p className="text-lg text-muted-foreground">
              Schedule a free consultation with our digital experts. We'll discuss your goals and how we can help.
            </p>
          </div>
          
          <div className="bg-secondary/40 rounded-2xl p-8 md:p-10 border border-border shadow-sm">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Appointment Requested!</h3>
                  <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                    Thank you for reaching out. We have received your appointment request and will confirm the date and time with you shortly via email.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-border bg-background text-foreground font-medium text-sm hover:bg-secondary transition-colors"
                  >
                    Book another appointment
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                      <input id="name" type="text" required placeholder="John Doe" value={formData.name} onChange={handleChange} className={inputClass} disabled={status === "loading"} />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
                      <input id="email" type="email" required placeholder="john@example.com" value={formData.email} onChange={handleChange} className={inputClass} disabled={status === "loading"} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">Phone Number *</label>
                      <input id="phone" type="tel" required placeholder="+1 (555) 000-0000" value={formData.phone} onChange={handleChange} className={inputClass} disabled={status === "loading"} />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">Service of Interest *</label>
                      <select id="service" required value={formData.service} onChange={handleChange} className={inputClass} disabled={status === "loading"}>
                        <option value="" disabled>Select a service</option>
                        <option value="Web Designing">Web Designing</option>
                        <option value="App Development">App Development</option>
                        <option value="SEO Services">SEO Services</option>
                        <option value="Social Media Marketing">Social Media Marketing</option>
                        <option value="PPC Advertising">PPC Advertising</option>
                        <option value="Content Writing">Content Writing Services</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="date" className="block text-sm font-medium text-foreground mb-2">Preferred Date *</label>
                      <input id="date" type="date" required value={formData.date} onChange={handleChange} className={inputClass} disabled={status === "loading"} />
                    </div>
                    <div>
                      <label htmlFor="time" className="block text-sm font-medium text-foreground mb-2">Preferred Time *</label>
                      <input id="time" type="time" required value={formData.time} onChange={handleChange} className={inputClass} disabled={status === "loading"} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="details" className="block text-sm font-medium text-foreground mb-2">Additional Details</label>
                    <textarea id="details" rows={4} placeholder="Tell us briefly about your project or requirements..." value={formData.details} onChange={handleChange} className={`${inputClass} resize-none`} disabled={status === "loading"} />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg transition-all hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                  >
                    {status === "loading" ? (
                      <>
                        <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        Processing...
                      </>
                    ) : (
                      "Confirm Appointment"
                    )}
                  </button>
                  {status === "error" && (
                    <p className="text-red-500 text-sm mt-2 text-center">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookAppointment;
