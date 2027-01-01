'use client';

import { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { apiClient } from '@/lib/api';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookNowModal({ isOpen, onClose }: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  
  // Form State - Aligned strictly with Mongoose Schema
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '', 
    email: '', 
    number: '', // Added to match backend
    projectType: '', 
    message: '',
  });

  useGSAP(() => {
    if (isOpen) {
      gsap.set(overlayRef.current, { display: 'flex' });
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(modalRef.current, { opacity: 0, scale: 0.95, y: 10 }, { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'power3.out' });
    } else {
      gsap.to(modalRef.current, { opacity: 0, scale: 0.95, y: 10, duration: 0.3 });
      gsap.to(overlayRef.current, { opacity: 0, duration: 0.3, onComplete: () => gsap.set(overlayRef.current, { display: 'none' }) });
    }
  }, { dependencies: [isOpen] });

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
        setFormData({ name: '', email: '', number: '', projectType: '', message: '' }); // Reset form
        onClose(); 
      }, 2000);
    } catch (error) {
      alert('Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div ref={overlayRef} className="fixed inset-0 z-40 hidden items-center justify-center p-4 bg-background/80 backdrop-blur-md" onClick={onClose}>
      <div 
        ref={modalRef}
        className="w-full max-w-xl max-h-fit bg-background border border-foreground/10 shadow-2xl relative flex flex-col rounded-sm"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 p-2 z-20 text-foreground/50 hover:text-foreground">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        {/* Scrollable Form */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <p className="text-2xl font-light text-foreground">Inquiry Received</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="text-2xl font-light mb-8 text-foreground">Book a Shoot</h3>
              
              <input 
                name="name" 
                value={formData.name}
                onChange={handleChange} 
                required 
                placeholder="Name" 
                className="w-full bg-transparent border-b border-foreground/20 py-3 text-foreground focus:outline-none focus:border-foreground" 
              />
              
              <div className="flex items-center space-x-8">
                <input 
                  name="email" 
                  type="email" 
                  value={formData.email}
                  onChange={handleChange} 
                  required 
                  placeholder="Email" 
                  className="w-1/2 bg-transparent border-b border-foreground/20 py-3 text-foreground focus:outline-none focus:border-foreground" 
                />

                <input 
                  name="number" 
                  type="tel" 
                  value={formData.number}
                  onChange={handleChange} 
                  required 
                  placeholder="Phone Number" 
                  className="w-1/2 bg-transparent border-b border-foreground/20 py-3 text-foreground focus:outline-none focus:border-foreground" 
                />
              </div>
              <select 
                name="projectType" 
                value={formData.projectType}
                onChange={handleChange} 
                required 
                className="w-full bg-transparent border-b border-foreground/20 py-3 text-foreground focus:outline-none focus:border-foreground"
              >
                <option value="" disabled className="bg-background text-foreground/50">Select Project Type</option>
                <option value="commercial" className="bg-background">Commercial / Brand</option>
                <option value="music-video" className="bg-background">Music Video</option>  
                <option value="short-film" className="bg-background">Wedding / Short Film</option>
                <option value="documentary" className="bg-background">Documentary</option>
                <option value="photography" className="bg-background">Photography</option>
              </select>

              <textarea 
                name="message" 
                value={formData.message}
                onChange={handleChange} 
                required 
                placeholder="Project Details" 
                rows={3} 
                className="w-full bg-transparent border-b border-foreground/20 py-3 text-foreground focus:outline-none focus:border-foreground resize-none" 
              />
              
              <button 
                type="submit" 
                disabled={isSubmitting} 
                className="w-full py-4 bg-foreground text-background text-xs uppercase tracking-widest hover:bg-foreground/90 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}