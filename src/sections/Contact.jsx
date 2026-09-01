import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { Linkedin, Github } from '../components/BrandIcons';

import { portfolioData } from '../data/portfolio';
import { LeetCodeIcon } from '../components/SocialLinks';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';

const Contact = () => {
  const { email, phone, location, socials } = portfolioData.personal;
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill in all form fields.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-lightBgSec relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section title */}
        <SectionTitle
          tag="Contact"
          title="Let's Build Something Together"
          subtitle="Have an opportunity, project idea, or simply want to connect? Reach out below!"
          center={true}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch select-text mt-8">
          {/* Left Column: Direct Info & Social Link Anchors */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="bg-white border border-lightBorder rounded-2xl p-6 shadow-sm">
                <h3 className="text-base font-extrabold text-textCharcoal mb-2 tracking-tight">
                  DINESH S
                </h3>
                <p className="text-xs text-textMuted leading-relaxed font-semibold">
                  Computer Science and Engineering Student, passionate about building scalable full-stack web products.
                </p>
              </div>

              {/* Direct clickable info cells */}
              <div className="space-y-3">
                {/* Email Trigger */}
                <a 
                  href={`mailto:${email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white border border-lightBorder hover:border-accentOrange/30 hover:bg-orange-50/5 transition-all duration-300 group shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-orange-50 border border-orange-100 text-accentOrange flex items-center justify-center group-hover:bg-accentOrange group-hover:text-white duration-300 shadow-sm flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase font-bold text-textMuted">Email Me</span>
                    <span className="text-xs font-bold text-textCharcoal group-hover:text-accentOrange transition-colors">{email}</span>
                  </div>
                </a>

                {/* Call Trigger */}
                <a 
                  href={`tel:${phone}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white border border-lightBorder hover:border-accentOrange/30 hover:bg-orange-50/5 transition-all duration-300 group shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-orange-50 border border-orange-100 text-accentOrange flex items-center justify-center group-hover:bg-accentOrange group-hover:text-white duration-300 shadow-sm flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase font-bold text-textMuted">Call Me</span>
                    <span className="text-xs font-bold text-textCharcoal group-hover:text-accentOrange transition-colors">{phone}</span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-lightBorder shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-lightBgSec border border-lightBorder text-textMuted flex items-center justify-center flex-shrink-0 shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase font-bold text-textMuted">Location</span>
                    <span className="text-xs font-bold text-textCharcoal">{location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social link buttons */}
            <div className="mt-8 border-t border-lightBorder pt-6 select-none">
              <h4 className="text-[10px] uppercase font-extrabold text-textMuted tracking-wider mb-4">Verification Links:</h4>
              <div className="flex flex-wrap gap-2.5">
                <a 
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border border-lightBorder bg-white hover:border-[#0077b5] hover:text-[#0077b5] transition-all duration-200 shadow-sm"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                
                <a 
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border border-lightBorder bg-white hover:border-[#24292e] hover:text-[#24292e] transition-all duration-200 shadow-sm"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a 
                  href={socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border border-lightBorder bg-white hover:border-[#ffa116] hover:text-[#ffa116] transition-all duration-200 shadow-sm"
                >
                  <LeetCodeIcon className="w-4 h-4" />
                  <span>LeetCode</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Message form card */}
          <div className="lg:col-span-7">
            <div className="prof-card rounded-3xl border border-lightBorder p-6 md:p-8 h-full flex flex-col justify-between bg-white">
              <h3 className="text-base font-extrabold text-textCharcoal mb-6 tracking-tight">
                Send Message
              </h3>

              {submitSuccess ? (
                <div className="flex-grow flex flex-col items-center justify-center text-center p-8 bg-lightBgSec border border-lightBorder rounded-2xl">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-3 animate-[scaleUp_0.3s_ease-out]" />
                  <h4 className="text-sm font-extrabold text-textCharcoal mb-2">Message Dispatched!</h4>
                  <p className="text-xs text-textMuted max-w-sm font-bold leading-relaxed">
                    Dinesh S has received your transmission and will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-[9px] uppercase font-extrabold text-textMuted select-none">
                      Your Name
                    </label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full bg-lightBgSec border border-lightBorder focus:border-accentOrange focus:ring-1 focus:ring-accentOrange/20 rounded-xl px-4 py-3 text-xs text-textCharcoal placeholder-textMuted/50 outline-none transition-colors shadow-xs"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-[9px] uppercase font-extrabold text-textMuted select-none">
                      Email Address
                    </label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. johndoe@example.com"
                      className="w-full bg-lightBgSec border border-lightBorder focus:border-accentOrange focus:ring-1 focus:ring-accentOrange/20 rounded-xl px-4 py-3 text-xs text-textCharcoal placeholder-textMuted/50 outline-none transition-colors shadow-xs"
                    />
                  </div>

                  {/* Message field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-[9px] uppercase font-extrabold text-textMuted select-none">
                      Message Content
                    </label>
                    <textarea 
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className="w-full bg-lightBgSec border border-lightBorder focus:border-accentOrange focus:ring-1 focus:ring-accentOrange/20 rounded-xl px-4 py-3 text-xs text-textCharcoal placeholder-textMuted/50 outline-none transition-colors resize-none shadow-xs"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-red-650 text-xs font-semibold">{errorMsg}</p>
                  )}

                  <Button 
                    variant="primary" 
                    icon={Send}
                    className="w-full mt-2 cursor-pointer bg-accentOrange hover:bg-accentOrangeDark text-white"
                    onClick={handleSubmit}
                  >
                    {isSubmitting ? 'Sending Message...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
export { Contact };
