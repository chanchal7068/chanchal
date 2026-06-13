'use client'

import { useState } from 'react'
import { Mail, MapPin, Calendar, CheckCircle2, Send } from 'lucide-react'
import { Github, Linkedin, Twitter } from '../ui/BrandIcons'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill out all fields.");
      return;
    }
    
    setStatus('sending')
    try {
      const response = await fetch("https://formsubmit.co/ajax/chanchal.40403@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
            _subject: `New Portfolio Message from ${form.name}`
        })
      });
      
      if (response.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('idle');
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error(error);
      setStatus('idle');
      alert("An error occurred. Please try again.");
    }
    
    setTimeout(() => {
      if (status !== 'idle') setStatus('idle');
    }, 5000);
  }

  return (
    <section id="contact" className="py-20 px-6 md:py-[120px] md:px-[60px]">
      {/* Header */}
      <div className="text-center mb-12 md:mb-[80px]">
        <div className="section-line mx-auto mb-4" />
        <p className="font-display text-[11px] tracking-[4px] uppercase text-gold mb-4">
          Get in Touch
        </p>
        <h2 className="font-display text-[clamp(32px,5vw,72px)] font-light leading-[1.1] mb-6 text-cream">
          Let's build something{' '}
          <span className="text-gold italic">remarkable.</span>
        </h2>
        <p className="font-display text-[14px] md:text-[15px] text-muted max-w-[480px] mx-auto leading-[1.8]">
          Open to full-time roles, freelance projects, and interesting collaborations.
          Drop me a message and I'll get back to you within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[80px] max-w-[1100px] mx-auto">
        {/* Contact Form */}
        <div>
          <div className="flex flex-col gap-6">
            {[
              { key: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe' },
              { key: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
            ].map((field) => (
              <div key={field.key}>
                <label className="block font-display text-[11px] tracking-[2px] uppercase text-muted mb-2">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  className="w-full bg-[#F5F0E8]/[0.03] border border-gold/15 text-cream px-4 py-3 md:px-[18px] md:py-[14px] font-display text-[14px] outline-none transition-colors duration-300 focus:border-gold"
                />
              </div>
            ))}

            <div>
              <label className="block font-display text-[11px] tracking-[2px] uppercase text-muted mb-2">
                Message
              </label>
              <textarea
                placeholder="Tell me about your project..."
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-[#F5F0E8]/[0.03] border border-gold/15 text-cream px-4 py-3 md:px-[18px] md:py-[14px] font-display text-[14px] outline-none resize-none transition-colors duration-300 focus:border-gold"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={status !== 'idle'}
              className={`w-full py-4 px-10 font-display text-[13px] font-medium tracking-[2px] uppercase flex items-center justify-center gap-3 transition-all duration-300 border-none ${
                status === 'idle'
                  ? 'bg-gold text-charcoal cursor-pointer hover:bg-gold-light'
                  : status === 'sent'
                  ? 'bg-gold-dark text-charcoal cursor-default'
                  : 'bg-gold text-charcoal cursor-default opacity-80'
              }`}
            >
              {status === 'idle' ? (
                <>
                  <Send size={16} /> Send Message
                </>
              ) : status === 'sending' ? (
                'Sending...'
              ) : (
                <>
                  <CheckCircle2 size={16} /> Message Sent
                </>
              )}
            </button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col justify-center gap-8 md:gap-10">
          {[
            { label: 'Email', value: 'chanchal.40403@gmail.com', href: 'mailto:chanchal.40403@gmail.com', icon: <Mail size={18} /> },
            { label: 'Location', value: 'Ghazipur, India', href: null, icon: <MapPin size={18} /> },
            { label: 'Availability', value: 'Open to opportunities', href: null, icon: <Calendar size={18} /> },
          ].map((item) => (
            <div key={item.label} className="border-l border-gold/20 pl-6 flex items-center gap-4">
              <div className="text-gold">
                {item.icon}
              </div>
              <div>
                <p className="font-display text-[10px] tracking-[3px] uppercase text-gold mb-1">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="font-display text-[16px] md:text-[18px] font-light text-cream no-underline transition-colors duration-300 hover:text-gold break-all"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="font-display text-[16px] md:text-[18px] font-light text-cream">
                    {item.value}
                  </p>
                )}
              </div>
            </div>
          ))}

          {/* Social Links */}
          <div className="border-l border-gold/20 pl-6 mt-2">
            <p className="font-display text-[10px] tracking-[3px] uppercase text-gold mb-4">
              Socials
            </p>
            <div className="flex flex-wrap gap-6 md:gap-8">
              {[
                { name: 'GitHub', url: 'https://github.com/chanchal7068', icon: <Github size={18} /> },
                { name: 'LinkedIn', url: 'https://www.linkedin.com/in/chanchalchauhandeveloper/', icon: <Linkedin size={18} /> },
                { name: 'Twitter', url: 'https://x.com/chanchal_softx1', icon: <Twitter size={18} /> },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted no-underline transition-all duration-300 flex items-center gap-2 hover:text-gold hover:-translate-y-0.5"
                >
                  {s.icon}
                  <span className="font-display text-[11px] md:text-[12px] tracking-[1px] uppercase">
                    {s.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
