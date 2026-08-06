'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
// import toast from 'react-hot-toast'; // Using alert fallback if toast is missing to prevent breaking

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', company: '', message: '' });
      
      // Try using global toast or fallback to alert
      if (typeof window !== 'undefined') {
        alert('Thank you! Your message has been sent successfully. We will be in touch shortly.');
      }
    }, 1500);
  };

  return (
    <div className="flex flex-col w-full min-h-screen">
      <section className="pt-32 pb-20 bg-burgundy-dark text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-cream/80 max-w-2xl mx-auto">
            Ready to transform your business? Let's discuss your AI strategy.
          </p>
        </div>
      </section>

      <section className="py-24 bg-cream dark:bg-[#1A1A1A] flex-grow">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            
            {/* Left: Form */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3 bg-white dark:bg-burgundy-dark p-10 rounded-3xl shadow-xl border border-burgundy/10"
            >
              <h2 className="text-3xl font-heading font-bold mb-8 text-dark-text dark:text-white">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-dark-text/80 dark:text-cream/80 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required 
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-burgundy/20 bg-cream/50 dark:bg-[#1A1A1A] dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-gold"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-dark-text/80 dark:text-cream/80 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required 
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-burgundy/20 bg-cream/50 dark:bg-[#1A1A1A] dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-gold"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-dark-text/80 dark:text-cream/80 mb-2">Company (Optional)</label>
                  <input 
                    type="text" 
                    id="company" 
                    name="company" 
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-burgundy/20 bg-cream/50 dark:bg-[#1A1A1A] dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-gold"
                    placeholder="Acme Corp"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-dark-text/80 dark:text-cream/80 mb-2">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required 
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-burgundy/20 bg-cream/50 dark:bg-[#1A1A1A] dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-gold resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-burgundy text-white hover:bg-burgundy-dark dark:bg-gold dark:text-burgundy-dark dark:hover:bg-white transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </motion.div>

            {/* Right: Info */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 space-y-8"
            >
              <div className="bg-burgundy dark:bg-[#2A0C16] text-white p-10 rounded-3xl shadow-xl h-full flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full"></div>
                
                <div>
                  <h3 className="text-2xl font-heading font-bold mb-8">Contact Information</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-white/10 rounded-full text-gold">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm text-cream/70 font-semibold mb-1">Email</p>
                        <p className="text-lg">hello@aurevix.ai</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-white/10 rounded-full text-gold">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm text-cream/70 font-semibold mb-1">Phone</p>
                        <p className="text-lg">+1 (555) 123-4567</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-white/10 rounded-full text-gold">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm text-cream/70 font-semibold mb-1">Location</p>
                        <p className="text-lg">Global Presence<br/><span className="text-sm text-cream/70">Headquartered in New York, NY</span></p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10">
                  <p className="text-sm text-cream/70 font-semibold mb-2">Business Hours</p>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM (EST)</p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
