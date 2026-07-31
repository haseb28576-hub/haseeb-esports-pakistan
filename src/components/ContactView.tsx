import { motion } from 'motion/react';
import { 
  PhoneCall, 
  Mail, 
  MessageCircle, 
  Youtube, 
  Facebook, 
  Instagram, 
  HelpCircle, 
  ChevronDown, 
  CheckCircle,
  Clock,
  ExternalLink
} from 'lucide-react';
import { useState } from 'react';

export default function ContactView() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "How do I register for a tournament?",
      a: "Create an account on Haseeb Esports Pakistan, navigate to the 'Tournaments' tab, select an upcoming match, send the entry fee to our JazzCash or Easypaisa account, upload the screenshot, and submit! Our admins will approve your slot within 1 hour."
    },
    {
      q: "How long does it take to verify payments?",
      a: "Our admin team verifies transactions 24/7. It usually takes between 15 to 45 minutes to change your ticket status from 'Pending' to 'Verified'."
    },
    {
      q: "Where do I find the Room ID and Password?",
      a: "Once your payment is verified, the Room ID and Password will be unlocked under the 'Live Matches' tab precisely 15 minutes before the match start time. You will also see a shortcut on your profile page."
    },
    {
      q: "What is the prize distribution duration?",
      a: "All cash prizes are transferred directly via JazzCash or Easypaisa within 2 hours of the final results and standings screenshot approval."
    },
    {
      q: "Are emulators allowed in standard tournaments?",
      a: "No. Unless explicitly stated in the title (e.g., 'Emulator Welcome'), all PUBG Mobile and Free Fire matches are mobile-only. Using emulators, iPads, or hacks will result in an immediate ban."
    }
  ];

  const toggleFaq = (index: number) => {
    if (openFaq === index) {
      setOpenFaq(null);
    } else {
      setOpenFaq(index);
    }
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* Header */}
      <section className="text-center space-y-4 max-w-3xl mx-auto px-4 pt-4">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold text-purple-400">
          <PhoneCall className="w-3.5 h-3.5 animate-bounce" />
          Get In Touch & 24/7 Support Desk
        </div>
        <h1 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white">
          SUPPORT <span className="text-amber-400 text-glow-gold">DESK</span>
        </h1>
        <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed">
          Need help registering, verifying your transaction, or claiming your tournament winnings? Reach out via WhatsApp or Email, or browse FAQs.
        </p>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Contact info channels (Covers 1 col) */}
        <div className="space-y-6 lg:col-span-1">
          
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wider font-display">Direct Channels</div>

          {/* WhatsApp Card */}
          <a 
            href="https://wa.me/923481549420" 
            target="_blank" 
            referrerPolicy="no-referrer"
            className="block glass-card rounded-2xl p-6 border border-purple-500/10 hover:border-purple-500/40 transition-all box-glow-purple group"
          >
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0">
                <MessageCircle className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h4 className="font-display font-extrabold text-base text-white flex items-center gap-1">
                  WhatsApp Support <ExternalLink className="w-3 h-3 text-gray-500 group-hover:text-green-400" />
                </h4>
                <p className="font-sans text-xs text-gray-400 mt-0.5">
                  Instant reply for registrations & prizes
                </p>
                <span className="font-mono text-xs text-green-400 font-bold block mt-2">
                  +92 348 1549420
                </span>
              </div>
            </div>
          </a>

          {/* Email Support */}
          <a 
            href="mailto:haseeb3866466@gmail.com" 
            className="block glass-card rounded-2xl p-6 border border-purple-500/10 hover:border-purple-500/40 transition-all box-glow-purple group"
          >
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-xl bg-purple-600/10 border border-purple-500/20 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h4 className="font-display font-extrabold text-base text-white flex items-center gap-1">
                  Email Support <ExternalLink className="w-3 h-3 text-gray-500 group-hover:text-purple-400" />
                </h4>
                <p className="font-sans text-xs text-gray-400 mt-0.5">
                  For brand collaborations & partnerships
                </p>
                <span className="font-mono text-xs text-purple-300 font-bold block mt-2">
                  haseeb3866466@gmail.com
                </span>
              </div>
            </div>
          </a>

          {/* Social Communities */}
          <div className="glass-card rounded-2xl p-6 border border-purple-500/10 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase text-white">Join Our Community</h4>
            
            <div className="grid grid-cols-3 gap-2">
              {/* Youtube */}
              <a 
                href="https://youtube.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="p-3 bg-zinc-950 border border-zinc-900 hover:border-red-500/30 rounded-xl flex flex-col items-center justify-center gap-1 transition-all group"
              >
                <Youtube className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" />
                <span className="text-[10px] text-gray-400">YouTube</span>
              </a>

              {/* Facebook */}
              <a 
                href="https://facebook.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="p-3 bg-zinc-950 border border-zinc-900 hover:border-blue-500/30 rounded-xl flex flex-col items-center justify-center gap-1 transition-all group"
              >
                <Facebook className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                <span className="text-[10px] text-gray-400">Facebook</span>
              </a>

              {/* Instagram */}
              <a 
                href="https://instagram.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="p-3 bg-zinc-950 border border-zinc-900 hover:border-pink-500/30 rounded-xl flex flex-col items-center justify-center gap-1 transition-all group"
              >
                <Instagram className="w-5 h-5 text-gray-400 group-hover:text-pink-500 transition-colors" />
                <span className="text-[10px] text-gray-400">Instagram</span>
              </a>
            </div>
          </div>

        </div>

        {/* FAQ Desk (Covers 2 cols) */}
        <div className="space-y-6 lg:col-span-2">
          
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wider font-display">Frequently Asked Questions</div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className={`glass-card rounded-2xl overflow-hidden border transition-all ${
                    isOpen ? 'border-purple-500/30 bg-purple-950/5' : 'border-zinc-900'
                  }`}
                >
                  
                  {/* Question */}
                  <div 
                    onClick={() => toggleFaq(idx)}
                    className="p-5 flex justify-between items-center cursor-pointer hover:bg-zinc-950/20"
                  >
                    <div className="flex gap-3 items-center">
                      <HelpCircle className="w-5 h-5 text-purple-400 shrink-0" />
                      <span className="font-display font-bold text-sm text-white">
                        {faq.q}
                      </span>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'transform rotate-180 text-purple-400' : ''}`} />
                  </div>

                  {/* Answer */}
                  {isOpen && (
                    <div className="p-5 border-t border-zinc-900 bg-black/30">
                      <p className="font-sans text-xs text-gray-300 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </div>

      </section>

    </div>
  );
}
