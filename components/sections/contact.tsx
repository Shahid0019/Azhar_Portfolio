'use client';

import { useState } from 'react';
import { apiClient } from '@/lib/api';

const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://www.instagram.com/azharehmad?igsh=OW1lOXlpa3d6cnk0&utm_source=qr' },
  { name: 'YouTube', href: 'https://youtube.com/@azharehmed?si=HfxyO5e-YzJT3Lrv' }
];

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number:'',
    projectType: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await apiClient.contacts.submitContact(formData);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', number:'', projectType: '', message: '' });
      }, 4000);
    } catch (error) {
      console.error('[Frontend] Form submission error:', error);
      alert('Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Left Column: Context & Atmosphere */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-foreground mb-6">
                Let&apos;s create <br />
                <span className="text-foreground/50">something lasting.</span>
              </h2>
              <p className="text-foreground/70 leading-relaxed font-light text-lg max-w-md mb-6">
                Whether you have a fully formed brief or just the seed of an idea, 
                I am currently accepting inquiries for commercial, narrative, and documentary projects.
              </p>
            </div>

            <div className="space-y-8 border-t border-foreground/10 pt-8 mt-auto">
              
              {/* Added Direct Contact Info */}
              <div>
                <p className="text-sm uppercase tracking-widest text-foreground/50 mb-2">Contact</p>
                <a href="mailto:azharahmad2034@gmail.com" className="block text-foreground hover:text-accent transition-colors font-light">
                  azharahmad2034@gmail.com
                </a>
                <a href="tel:+919797014877" className="block text-foreground hover:text-accent transition-colors font-light mt-1">
                  +91 9797014877
                </a>
              </div>

              <div>
                <p className="text-sm uppercase tracking-widest text-foreground/50 mb-4">Socials</p>
                <div className="flex flex-wrap gap-6">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-accent transition-colors text-sm font-light relative group"
                    >
                      {social.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: The Form */}
          <div className="lg:col-span-7">
            <div className="bg-foreground/[0.02] border border-foreground/10 rounded-2xl p-8 md:p-12 backdrop-blur-sm">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center animate-in fade-in duration-700">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-2xl font-light text-foreground mb-2">Inquiry Received</p>
                  <p className="text-foreground/60 font-light">I will review your brief and respond within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in duration-500">
                  
                  {/* Row 1: Name & Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="relative group">
                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="peer w-full bg-transparent border-b border-foreground/20 px-0 py-3 text-foreground placeholder-transparent focus:outline-none focus:border-foreground transition-colors"
                        placeholder="Name"
                      />
                      <label 
                        htmlFor="name" 
                        className="absolute left-0 -top-3.5 text-xs text-foreground/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-foreground/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-foreground"
                      >
                        Your Name
                      </label>
                    </div>

                    <div className="relative group">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="peer w-full bg-transparent border-b border-foreground/20 px-0 py-3 text-foreground placeholder-transparent focus:outline-none focus:border-foreground transition-colors"
                        placeholder="Email"
                      />
                      <label 
                        htmlFor="email" 
                        className="absolute left-0 -top-3.5 text-xs text-foreground/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-foreground/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-foreground"
                      >
                        Email Address
                      </label>
                    </div>
                  </div>

                  {/* Row 2: Phone Number & Project Type */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="relative group">
                      <input
                        type="tel"
                        name="number"
                        id="number"
                        value={formData.number}
                        onChange={handleChange}
                        required
                        className="peer w-full bg-transparent border-b border-foreground/20 px-0 py-3 text-foreground placeholder-transparent focus:outline-none focus:border-foreground transition-colors"
                        placeholder="Phone Number"
                      />
                      <label 
                        htmlFor="number" 
                        className="absolute left-0 -top-3.5 text-xs text-foreground/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-foreground/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-foreground"
                      >
                        Phone Number
                      </label>
                    </div>

                    <div className="relative">
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border-b border-foreground/20 px-0 py-3 text-foreground focus:outline-none focus:border-foreground transition-colors appearance-none cursor-pointer"
                      >
                        <option value="" disabled className="bg-background text-foreground/50">Select Project Type</option>
                        <option value="commercial" className="bg-background">Commercial / Brand</option>
                        <option value="music-video" className="bg-background">Music Video</option>
                        <option value="short-film" className="bg-background">Narrative / Short Film</option>
                        <option value="documentary" className="bg-background">Documentary</option>
                      </select>
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-foreground/50">
                        ▼
                      </div>
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="relative group pt-2">
                    <textarea
                      name="message"
                      id="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="peer w-full bg-transparent border-b border-foreground/20 px-0 py-3 text-foreground placeholder-transparent focus:outline-none focus:border-foreground transition-colors resize-none"
                      placeholder="Message"
                    />
                    <label 
                      htmlFor="message" 
                      className="absolute left-0 top-0 text-xs text-foreground/50 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-foreground/50 peer-placeholder-shown:top-6 peer-focus:top-0 peer-focus:text-xs peer-focus:text-foreground"
                    >
                      Project Details
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto px-12 py-4 bg-foreground text-background text-sm tracking-widest uppercase hover:bg-foreground/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 group mt-4"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Submit Inquiry
                        <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">→</span>
                      </>
                    )}
                  </button>
                  
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}