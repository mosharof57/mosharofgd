import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Send, CheckCircle, Sparkles, AlertTriangle } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Simple, robust client-side validation
  const validateForm = () => {
    const errors: {[key: string]: string} = {};
    if (!formData.name.trim()) errors.name = 'Please provide your full name.';
    if (!formData.email.trim()) {
      errors.email = 'Please provide your email address.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim()) errors.subject = 'Subject is required.';
    if (!formData.message.trim()) errors.message = 'Please type a message.';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error as user types
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate an API network request roundtrip
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background ambient orbs */}
      <div className="absolute bottom-[10%] left-[5%] w-80 h-80 rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-blue/5 border border-brand-blue/10 mb-3 shadow-sm"
          >
            <Mail className="h-3.5 w-3.5 text-brand-blue" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">Get In Touch</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight"
          >
            Let's Build Something Great
          </motion.h2>
          <p className="text-slate-600 mt-3 max-w-lg mx-auto text-sm sm:text-base">
            Have an upcoming project, brand redesign, or creative collaboration? Drop me a message!
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form & Messages */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-2xl glass-panel border border-slate-200/80 shadow-md p-6 sm:p-8 bg-white/80"
          >
            <h3 className="font-display font-semibold text-xl text-slate-800 mb-6 flex items-center gap-2">
              Send a Message
            </h3>

            <AnimatePresence mode="wait">
              {!submitSuccess ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name Field */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name-input" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Your Name</label>
                      <input
                        id="name-input"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`px-4 py-3 rounded-xl bg-white border ${
                          formErrors.name ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-100' : 'border-slate-200 focus:border-brand-blue/50 focus:ring-2 focus:ring-brand-blue/10'
                        } text-slate-800 text-sm outline-none transition-all`}
                        placeholder="Enter your name"
                      />
                      {formErrors.name && (
                        <p className="text-[11px] text-red-500 flex items-center gap-1 mt-0.5">
                          <AlertTriangle className="h-3 w-3" />
                          {formErrors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email-input" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Your Email</label>
                      <input
                        id="email-input"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`px-4 py-3 rounded-xl bg-white border ${
                          formErrors.email ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-100' : 'border-slate-200 focus:border-brand-blue/50 focus:ring-2 focus:ring-brand-blue/10'
                        } text-slate-800 text-sm outline-none transition-all`}
                        placeholder="Enter your email"
                      />
                      {formErrors.email && (
                        <p className="text-[11px] text-red-500 flex items-center gap-1 mt-0.5">
                          <AlertTriangle className="h-3 w-3" />
                          {formErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject Field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="subject-input" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Subject</label>
                    <input
                      id="subject-input"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className={`px-4 py-3 rounded-xl bg-white border ${
                        formErrors.subject ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-100' : 'border-slate-200 focus:border-brand-blue/50 focus:ring-2 focus:ring-brand-blue/10'
                      } text-slate-800 text-sm outline-none transition-all`}
                      placeholder="What's this about?"
                    />
                    {formErrors.subject && (
                      <p className="text-[11px] text-red-500 flex items-center gap-1 mt-0.5">
                        <AlertTriangle className="h-3 w-3" />
                        {formErrors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message-input" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Message</label>
                    <textarea
                      id="message-input"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`px-4 py-3 rounded-xl bg-white border ${
                        formErrors.message ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-100' : 'border-slate-200 focus:border-brand-blue/50 focus:ring-2 focus:ring-brand-blue/10'
                      } text-slate-800 text-sm outline-none resize-none transition-all`}
                      placeholder="Write your message here..."
                    />
                    {formErrors.message && (
                      <p className="text-[11px] text-red-500 flex items-center gap-1 mt-0.5">
                        <AlertTriangle className="h-3 w-3" />
                        {formErrors.message}
                      </p>
                    )}
                  </div>

                  <button
                    id="submit-contact"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-blue to-brand-cyan text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-brand-cyan/10 hover:shadow-brand-cyan/20 active:scale-[0.99] transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        Sending message...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center justify-center py-12 px-4"
                >
                  <div className="h-16 w-16 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-brand-blue flex items-center justify-center mb-6">
                    <CheckCircle className="h-8 w-8 animate-bounce" />
                  </div>
                  <h4 className="font-display font-bold text-xl text-slate-800 mb-2">Message Transmitted!</h4>
                  <p className="text-sm text-slate-600 max-w-sm leading-relaxed mb-6">
                    Thank you! Your inquiry was forwarded successfully. Mosharof will review details and reply back via email within 24 business hours.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="px-6 py-2.5 rounded-full border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Column: Cards & Maps */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Contact details widget */}
            <div className="rounded-2xl glass-panel border border-slate-200/80 shadow-md p-6 sm:p-8 flex flex-col gap-5 bg-white/80">
              <h3 className="font-display font-semibold text-lg text-slate-800">Contact Info</h3>

              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Phone</p>
                  <a href={`tel:${PERSONAL_INFO.contact.phone}`} className="text-sm text-slate-700 hover:text-brand-blue transition-colors">
                    {PERSONAL_INFO.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Email</p>
                  <a href={`mailto:${PERSONAL_INFO.contact.email}`} className="text-sm text-slate-700 hover:text-brand-blue transition-colors">
                    {PERSONAL_INFO.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue shrink-0">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Location</p>
                  <p className="text-sm text-slate-700">{PERSONAL_INFO.contact.location}</p>
                </div>
              </div>
            </div>

            {/* Premium grayscale custom invert Map Box */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 h-[230px] bg-white relative group shadow-md">
              {/* Map overlay helper */}
              <div className="absolute inset-0 bg-brand-blue/5 pointer-events-none group-hover:opacity-0 transition-opacity z-10" />

              <iframe
                title="Google Maps Embed Location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(PERSONAL_INFO.contact.mapQuery)}&t=m&z=12&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full border-0 opacity-90 rounded-2xl scale-[1.01]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
