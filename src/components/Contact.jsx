import { useState } from 'react';

export default function Contact() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(formData).toString(),
      });

      const text = await response.text();
      if (response.ok) {
        setStatus(text);
        setFormData({ name: '', email: '', company: '', phone: '', message: '' });
      } else {
        setStatus(text);
      }
    } catch (error) {
      setStatus('There was an error sending your message.');
    }
  };

  return (
    <div className="relative w-full max-w-[800px] h-[600px] perspective-1000">
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        {/* Front of the card */}
        <div className="absolute w-full h-full backface-hidden">
          <div className="glass-panel w-full h-full rounded-2xl flex flex-col items-center justify-center text-center p-8">
            <h2 className="text-4xl font-bold text-white mb-4">Ready to build the future?</h2>
            <p className="text-white/80 mb-8">Click the button below to get in touch with us.</p>
            <button
              className="h-14 px-8 rounded-xl bg-primary hover:bg-primary-hover text-white text-base font-bold shadow-lg"
              onClick={handleFlip}
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Back of the card */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180">
          <div className="glass-panel w-full h-full rounded-2xl p-8 md:p-12">
            <button
              className="absolute top-6 right-6 text-white/40 hover:text-white hover:bg-white/10 rounded-full p-2 transition-all duration-300"
              onClick={handleFlip}
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center p-3 mb-4 rounded-full bg-primary/10 border border-primary/20 shadow-[0_0_15px_rgba(89,13,242,0.3)]">
                <span className="material-symbols-outlined text-primary text-2xl">rocket_launch</span>
              </div>
              <h1 className="text-white tracking-tight text-3xl md:text-4xl font-bold leading-tight mb-3 drop-shadow-lg">
                Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">upgrade your site?</span>
              </h1>
              <p className="text-white/60 text-base md:text-lg font-normal leading-normal max-w-lg mx-auto">
                Tell us about your project. Our AI works fast, and so do we.
              </p>
            </div>
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="flex flex-col md:flex-row gap-6">
                <label className="flex flex-col flex-1 group">
                  <p className="text-white/50 text-xs font-bold tracking-widest uppercase mb-2 ml-1 group-focus-within:text-primary transition-colors">Name</p>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-[20px]">person</span>
                    <input className="glass-input form-input flex w-full rounded-xl text-white border border-[#433168]/50 focus:border-primary focus:ring-1 focus:ring-primary bg-[#221834]/50 h-14 placeholder:text-white/20 pl-11 pr-4 text-base font-medium transition-all duration-300 hover:border-[#433168]" placeholder="Enter your full name" type="text" name="name" value={formData.name} onChange={handleChange} />
                  </div>
                </label>
                <label className="flex flex-col flex-1 group">
                  <p className="text-white/50 text-xs font-bold tracking-widest uppercase mb-2 ml-1 group-focus-within:text-primary transition-colors">Company <span className="text-primary">*</span></p>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-[20px]">business</span>
                    <input className="glass-input form-input flex w-full rounded-xl text-white border border-[#433168]/50 focus:border-primary focus:ring-1 focus:ring-primary bg-[#221834]/50 h-14 placeholder:text-white/20 pl-11 pr-4 text-base font-medium transition-all duration-300 hover:border-[#433168]" placeholder="Company Name" required type="text" name="company" value={formData.company} onChange={handleChange} />
                  </div>
                </label>
              </div>
              <div className="flex flex-col md:flex-row gap-6">
                <label className="flex flex-col flex-1 group">
                  <p className="text-white/50 text-xs font-bold tracking-widest uppercase mb-2 ml-1 group-focus-within:text-primary transition-colors">Email Address</p>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-[20px]">mail</span>
                    <input className="glass-input form-input flex w-full rounded-xl text-white border border-[#433168]/50 focus:border-primary focus:ring-1 focus:ring-primary bg-[#221834]/50 h-14 placeholder:text-white/20 pl-11 pr-4 text-base font-medium transition-all duration-300 hover:border-[#433168]" placeholder="name@company.com" type="email" name="email" value={formData.email} onChange={handleChange} />
                  </div>
                </label>
                <label className="flex flex-col flex-1 group">
                  <p className="text-white/50 text-xs font-bold tracking-widest uppercase mb-2 ml-1 group-focus-within:text-primary transition-colors">Phone (Optional)</p>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-[20px]">call</span>
                    <input className="glass-input form-input flex w-full rounded-xl text-white border border-[#433168]/50 focus:border-primary focus:ring-1 focus:ring-primary bg-[#221834]/50 h-14 placeholder:text-white/20 pl-11 pr-4 text-base font-medium transition-all duration-300 hover:border-[#433168]" placeholder="+1 (555) 000-0000" type="tel" name="phone" value={formData.phone} onChange={handleChange} />
                  </div>
                </label>
              </div>
              <label className="flex flex-col w-full group">
                <p className="text-white/50 text-xs font-bold tracking-widest uppercase mb-2 ml-1 group-focus-within:text-primary transition-colors">What are we building?</p>
                <textarea className="glass-input form-textarea flex w-full rounded-xl text-white border border-[#433168]/50 focus:border-primary focus:ring-1 focus:ring-primary bg-[#221834]/50 min-h-[140px] placeholder:text-white/20 p-4 text-base font-medium resize-y transition-all duration-300 hover:border-[#433168]" placeholder="Describe your project, timeline, and any specific AI requirements..." name="message" value={formData.message} onChange={handleChange}></textarea>
              </label>
              <div className="pt-4 flex justify-end items-center gap-6">
                <button className="group relative flex items-center justify-center gap-3 w-full md:w-auto px-8 h-14 bg-primary hover:bg-[#6b26f5] text-white rounded-xl font-bold text-base transition-all duration-300 shadow-[0_0_20px_rgba(89,13,242,0.4)] hover:shadow-[0_0_30px_rgba(89,13,242,0.6)] hover:-translate-y-0.5 active:translate-y-0 overflow-hidden" type="submit">
                  <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0"></div>
                  <span className="relative z-10">Launch Project</span>
                  <span className="material-symbols-outlined relative z-10 transition-transform group-hover:translate-x-1">arrow_forward</span>
                </button>
              </div>
              {status && <p className="text-center text-white/80 mt-4">{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
