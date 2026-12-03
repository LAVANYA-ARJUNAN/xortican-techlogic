import React, { useState } from 'react';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import emailjs from '@emailjs/browser';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    serviceType: '',
    customService: '',
    message: ''
  });
  const [isManualEntry, setIsManualEntry] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (e) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, serviceType: value }));
    setIsManualEntry(value === 'OTHER');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);

    // Determine the subject title based on selected service
    const finalService = isManualEntry ? formData.customService : formData.serviceType;
    const templateParams = {
      title: `Project Inquiry - ${finalService || 'General'}`,
      name: formData.name,
      email: formData.email,
      message: `Selected Module: ${finalService}\n\nProject Brief:\n${formData.message}`
    };

    try {
      // Replace YOUR_TEMPLATE_ID and YOUR_PUBLIC_KEY with your credentials
      await emailjs.send(
        'service_l6sb5jz', 
        'template_1oeskdb', 
        templateParams, 
        'fNYrh70Ytc4wpQcHS'
      );

      alert('Message deployed successfully!');
      
      // Reset Form State
      setFormData({
        name: '',
        email: '',
        serviceType: '',
        customService: '',
        message: ''
      });
      setIsManualEntry(false);
    } catch (error) {
      console.error('EmailJS Error:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="relative min-h-screen w-full bg-[#0a0a0a] py-12 md:py-24 overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute top-0 right-0 w-125 h-125 bg-green-500/10 blur-[120px] rounded-full z-0"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
        
        {/* Left Side: Info & Branding */}
        <div className="flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest mb-6 w-fit">
            System.Contact_Initiated
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight uppercase tracking-tighter">
            LET’S BUILD <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
              SOMETHING NEXT.
            </span>
          </h1>
          
          <p className="mt-8 text-gray-400 max-w-md leading-relaxed uppercase tracking-wide text-sm">
            Based in Coimbatore, engineering global solutions. Reach out to architect your digital future.
          </p>

          <div className="mt-12 space-y-8">
            {/* Email Section */}
            <div className="flex items-start gap-5 group">
              <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-green-500 group-hover:border-green-500/50 transition-colors shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em]">Official Inquiry</h4>
                <p className="text-gray-400 mt-1 font-medium select-all">contact@xorticantechnologies.com</p>
              </div>
            </div>

            {/* Phone Section */}
            <div className="flex items-start gap-5 group">
              <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-green-500 group-hover:border-green-500/50 transition-colors shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em]">Direct Line</h4>
                <div className="space-y-1 mt-1">
                  <p className="text-gray-400 font-medium">+91 85310 73444</p>
                  <p className="text-gray-500 text-xs font-mono">0422-4218177</p>
                </div>
              </div>
            </div>

            {/* Address Section */}
            <div className="flex items-start gap-5 group">
              <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-green-500 group-hover:border-green-500/50 transition-colors shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em]">Operational Base</h4>
                <p className="text-gray-400 mt-1 leading-relaxed max-w-70 text-sm uppercase tracking-wider">
                  243, Vivekananda Rd, Ram Nagar,<br />
                  Gandhipuram, Coimbatore,<br />
                  Tamil Nadu 641009
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: The Form */}
        <div className="relative">
          <div className="p-8 md:p-12 bg-white/5 border border-white/10 backdrop-blur-xl rounded-sm">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-gray-500  tracking-widest">Client Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="E.G. HARVEY SPECTER"
                    style={{ textTransform: 'none' }}
                    className="bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-green-500 transition-colors uppercase text-sm w-full"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-gray-500 tracking-widest">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="CLIENT@COMPANY.COM"
                    style={{ textTransform: 'none' }}
                    className="bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-green-500 transition-colors uppercase text-sm w-full"
                  />
                </div>
              </div>

              {/* Service Selection */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-500 tracking-widest">Service Module</label>
                <div className="relative">
                  <select 
                    value={formData.serviceType}
                    onChange={handleServiceChange}
                    required
                    className="w-full bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-green-500 transition-colors appearance-none uppercase text-sm cursor-pointer"
                  >
                    <option className="bg-[#0a0a0a]" value="">Select a Module</option>
                    <option className="bg-[#0a0a0a]" value="STRATEGY">Strategy & Discovery</option>
                    <option className="bg-[#0a0a0a]" value="WEB">Web Engineering (MERN)</option>
                    <option className="bg-[#0a0a0a]" value="MOBILE">Mobile Architecture</option>
                    <option className="bg-[#0a0a0a]" value="CLOUD">Cloud & QA Solutions</option>
                    <option className="bg-[#0a0a0a]" value="OTHER">Other (Manual Entry)</option>
                  </select>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                    ▾
                  </div>
                </div>
              </div>

              {/* Conditional Manual Entry Field */}
              {isManualEntry && (
                <div className="flex flex-col gap-2 animate-[fadeIn_0.3s_ease-out]">
                  <label className="text-[10px] font-bold text-green-400 tracking-widest">Specify Service</label>
                  <input 
                    type="text" 
                    name="customService"
                    value={formData.customService}
                    onChange={handleInputChange}
                    required={isManualEntry}
                    placeholder="E.G. BLOCKCHAIN / AI AUDIT"
                    style={{ textTransform: 'none' }}
                    className="bg-transparent border-b border-green-400 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors uppercase text-sm"
                  />
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-500  tracking-widest">Project Brief</label>
                <textarea 
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  placeholder="DESCRIBE THE TECHNICAL CHALLENGE..."
                  style={{ textTransform: 'none' }}
                  className="bg-transparent border-b border-white/10 py-3 text-white focus:outline-none focus:border-green-500 transition-colors resize-none uppercase text-sm w-full"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={isSending}
                className="w-full py-5 mt-6 cursor-pointer bg-green-500 text-black font-black uppercase tracking-[0.3em] text-xs hover:bg-green-400 transition-all hover:scale-[1.01] active:scale-95 shadow-[0_0_20px_rgba(34,197,94,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSending ? 'Deploying...' : 'Deploy Message →'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Real Google Map Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 mt-20 md:mt-28 relative z-10">
        <div className="border-t border-white/10 pt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-bold tracking-[0.35em] text-green-500 uppercase block mb-3">
                Location // Google Maps
              </span>
              <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
                Xortican Technologies Pvt Ltd
              </h2>
              <p className="text-gray-400 text-sm mt-2">
                243, Vivekananda Rd, Ram Nagar, Gandhipuram, Coimbatore, Tamil Nadu 641009
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Xortican+Technologies+Pvt+Ltd,+243,+Vivekananda+Rd,+Ram+Nagar,+Gandhipuram,+Coimbatore,+Tamil+Nadu+641009"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-black font-black text-xs uppercase tracking-wider rounded-sm hover:bg-white transition-all w-fit shrink-0"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="relative max-w-4xl mx-auto border border-white/10 bg-[#0C0C0C] rounded-sm overflow-hidden shadow-[0_20px_50px_-20px_rgba(34,197,94,0.15)]">
            <iframe
              title="Xortican Technologies Pvt Ltd — Gandhipuram, Coimbatore"
              src="https://www.google.com/maps?q=Xortican+Technologies+Pvt+Ltd,+243,+Vivekananda+Rd,+Ram+Nagar,+Gandhipuram,+Coimbatore,+Tamil+Nadu+641009&output=embed"
              className="w-full h-[260px] md:h-[320px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      {/* Tailwind Style for the simple fade-in if not in global CSS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default ContactPage;