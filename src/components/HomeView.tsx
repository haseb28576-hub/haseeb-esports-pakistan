import { motion } from 'motion/react';
import { Trophy, Shield, Smartphone, Zap, Flame, Award, ArrowRight, Bell, Coins } from 'lucide-react';
import { Announcement } from '../types';

interface HomeViewProps {
  onNavigate: (tab: string) => void;
  announcements: Announcement[];
}

export default function HomeView({ onNavigate, announcements }: HomeViewProps) {
  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gaming-grid pt-10">
        
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

        {/* Diagonal Slanted Graphic Accent */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent z-10"></div>
        
        {/* Actual Visual Background Representing Free Fire & PUBG */}
        <div className="absolute inset-0 flex opacity-40 mix-blend-lighten pointer-events-none">
          <div className="w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center border-r border-purple-500/10"></div>
          <div className="w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 text-center z-20 space-y-8">
          
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/50 border border-purple-500/30 text-xs font-bold text-purple-300 uppercase tracking-widest"
          >
            <Flame className="w-4 h-4 text-amber-400 animate-bounce" />
            Pakistan's Premier Esports Hub
          </motion.div>

          {/* Heading */}
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="font-display font-black text-5xl md:text-7xl lg:text-8xl tracking-tight leading-none"
          >
            HASEEB <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-600 to-amber-400 text-glow-purple">ESPORTS</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-sans text-gray-400 text-base md:text-xl max-w-2xl mx-auto"
          >
            Compete in Free Fire & PUBG Mobile Tournaments daily. Win massive cash rewards transferred directly to your JazzCash or Easypaisa account.
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => onNavigate('tournaments')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-extrabold uppercase tracking-wider text-sm text-black bg-gradient-to-r from-purple-500 to-purple-400 hover:from-purple-400 hover:to-purple-300 transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_25px_rgba(168,85,247,0.4)] flex items-center justify-center gap-2"
            >
              <Trophy className="w-5 h-5 text-black" />
              Register Now
            </button>
            
            <button
              onClick={() => onNavigate('live')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-extrabold uppercase tracking-wider text-sm text-amber-400 hover:text-amber-300 border-2 border-amber-500/40 hover:border-amber-400 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
              Live Tournaments
            </button>
          </motion.div>

          {/* Platform stats */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 max-w-4xl mx-auto border-t border-zinc-900/80"
          >
            {[
              { val: '25,000+ PKR', label: 'Weekly Prize Pool' },
              { val: '1,500+', label: 'Registered Squads' },
              { val: '100% Secure', label: 'JazzCash / Easypaisa' },
              { val: '24/7 Support', label: 'Via WhatsApp' },
            ].map((stat, i) => (
              <div key={i} className="text-center p-3 rounded-xl bg-zinc-950/40 border border-zinc-900/50">
                <div className="font-display font-extrabold text-lg md:text-xl text-purple-400">{stat.val}</div>
                <div className="font-sans text-xs text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* 2. Featured Games Section (Free Fire & PUBG Mobile) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h2 className="font-display font-black text-3xl md:text-5xl uppercase text-white tracking-tight">
            SUPPORTED <span className="text-purple-500 text-glow-purple">GAMES</span>
          </h2>
          <p className="font-sans text-gray-400 max-w-xl mx-auto text-sm md:text-base">
            Select your battlefield. Register as Solo, Duo, or full Squad and showcase your gaming expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Free Fire Card */}
          <div className="group relative rounded-2xl overflow-hidden bg-gradient-to-b from-purple-900/30 to-zinc-950 border border-purple-900/40 transition-all duration-300 hover:border-purple-500/50 hover:scale-[1.01] box-glow-purple">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
            <div className="h-64 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600')] bg-cover bg-center group-hover:scale-105 transition-transform duration-500 opacity-60"></div>
            <div className="relative p-8 z-20 space-y-4">
              <span className="inline-block px-3 py-1 rounded bg-purple-600/20 border border-purple-500/30 text-[10px] font-bold text-purple-400 uppercase tracking-widest">
                Garena Free Fire
              </span>
              <h3 className="font-display font-bold text-2xl text-white">Bermuda, Purgatory & Kalahari</h3>
              <p className="font-sans text-sm text-gray-400">
                Daily clashes with standard esports rules, active admins, live point tables, and dedicated support for standard UID players.
              </p>
              <button 
                onClick={() => onNavigate('tournaments')}
                className="flex items-center gap-2 font-display text-sm font-bold text-purple-400 group-hover:text-purple-300"
              >
                View FF Matches <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* PUBG Mobile Card */}
          <div className="group relative rounded-2xl overflow-hidden bg-gradient-to-b from-amber-900/20 to-zinc-950 border border-amber-900/40 transition-all duration-300 hover:border-amber-500/50 hover:scale-[1.01] box-glow-gold">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
            <div className="h-64 bg-[url('https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600')] bg-cover bg-center group-hover:scale-105 transition-transform duration-500 opacity-60"></div>
            <div className="relative p-8 z-20 space-y-4">
              <span className="inline-block px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-[10px] font-bold text-amber-400 uppercase tracking-widest">
                PUBG Mobile
              </span>
              <h3 className="font-display font-bold text-2xl text-white">Erangel & Miramar</h3>
              <p className="font-sans text-sm text-gray-400">
                Join Pakistani conquerors. Intense tactical survival maps, custom rooms, transparent ranking points, and large cash rewards.
              </p>
              <button 
                onClick={() => onNavigate('tournaments')}
                className="flex items-center gap-2 font-display text-sm font-bold text-amber-400 group-hover:text-amber-300"
              >
                View PUBG Matches <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Core Values / Why Choose Us */}
      <section className="bg-zinc-950/60 border-y border-purple-900/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Daily Tournaments */}
            <div className="glass-card rounded-2xl p-8 space-y-4 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
              <div className="w-12 h-12 rounded-xl bg-purple-600/10 flex items-center justify-center border border-purple-500/20">
                <Coins className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-white">Daily Tournaments</h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed">
                Play multiple matches every day. Affordable entry fees starting from just 40 PKR, allowing everyone to participate and earn.
              </p>
            </div>

            {/* Fair Play Anti-Cheat */}
            <div className="glass-card-gold rounded-2xl p-8 space-y-4 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                <Shield className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-white">Strict Fair Play</h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed">
                Our active moderator team spectates matches live to guarantee a hack-free space. Emulator bans are strictly enforced for cellular tournaments.
              </p>
            </div>

            {/* Fast Rewards */}
            <div className="glass-card rounded-2xl p-8 space-y-4 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
              <div className="w-12 h-12 rounded-xl bg-purple-600/10 flex items-center justify-center border border-purple-500/20">
                <Zap className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-white">Instant JazzCash & Easypaisa</h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed">
                No delays in claiming prize money. Winning rewards are transferred safely to your mobile wallets within 2 hours of match completion.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Announcements Panel */}
      {announcements.length > 0 && (
        <section className="max-w-4xl mx-auto px-4">
          <div className="glass-card rounded-2xl p-6 border border-purple-500/20">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-zinc-800">
              <Bell className="w-5 h-5 text-amber-400 animate-bounce" />
              <h2 className="font-display font-extrabold text-lg uppercase tracking-wider text-white">
                Platform Announcements & Rules
              </h2>
            </div>
            
            <div className="space-y-6">
              {announcements.map((ann) => (
                <div key={ann.id} className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-900 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold text-sm text-purple-400">{ann.title}</h3>
                    <span className="font-mono text-[10px] text-gray-500">
                      {new Date(ann.dateTime).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed">{ann.content}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Mobile App Preview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl overflow-hidden p-8 md:p-12 relative flex flex-col md:flex-row items-center gap-12 bg-gradient-to-r from-purple-950/20 via-black to-zinc-950">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl -z-10"></div>
          
          <div className="flex-1 space-y-6">
            <span className="inline-block px-3 py-1 rounded bg-amber-400/10 border border-amber-500/20 text-[10px] font-mono text-amber-400 uppercase tracking-widest">
              COMING SOON TO ANDROID & IOS
            </span>
            <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-white leading-tight">
              PLAY FROM YOUR <span className="text-purple-500 text-glow-purple">MOBILE APP</span>
            </h2>
            <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed">
              Experience ultra-fast registrations, real-time match room notification popups, offline login tokens, and interactive chat support with our upcoming mobile app.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-left">
                <Smartphone className="w-6 h-6 text-purple-400" />
                <div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase">Download for</div>
                  <div className="font-display font-extrabold text-sm text-white">Google Play APK</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-left opacity-60">
                <Smartphone className="w-6 h-6 text-amber-400" />
                <div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase">Download on</div>
                  <div className="font-display font-extrabold text-sm text-white">Apple App Store</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex-1 flex justify-center">
            {/* Elegant Mock Phone Frame */}
            <div className="w-64 h-[450px] rounded-[36px] border-[6px] border-zinc-800 bg-black shadow-[0_0_40px_rgba(168,85,247,0.15)] relative overflow-hidden p-2">
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-4 bg-zinc-800 rounded-full z-30"></div>
              
              {/* Phone Content Screen Mock */}
              <div className="w-full h-full rounded-[28px] bg-zinc-950 p-4 overflow-y-auto space-y-4 border border-zinc-900/50">
                <div className="flex justify-between items-center text-[10px] text-zinc-600 font-mono">
                  <span>Haseeb Esports</span>
                  <span>100%</span>
                </div>
                
                <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/20">
                  <div className="text-[9px] text-purple-400 font-bold uppercase">Featured Tournament</div>
                  <div className="text-xs font-display font-extrabold text-white mt-1">Free Fire PK Cup</div>
                  <div className="flex justify-between items-center text-[10px] text-gray-400 mt-2 font-mono">
                    <span>Fee: 150 PKR</span>
                    <span className="text-amber-400 font-bold">15,000 PKR</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-[9px] text-gray-500 font-bold uppercase">Leaderboard Top 3</div>
                  <div className="space-y-1">
                    {[
                      { r: 1, name: 'Zain_FF', pts: '340 pts' },
                      { r: 2, name: 'Portal_Uzair', pts: '295 pts' },
                      { r: 3, name: 'i8_Blade', pts: '280 pts' }
                    ].map((lead, index) => (
                      <div key={index} className="flex justify-between items-center p-1.5 rounded bg-zinc-900/60 text-[10px]">
                        <span className="text-amber-400 font-bold">#{lead.r}</span>
                        <span className="text-gray-300 font-medium truncate max-w-[80px]">{lead.name}</span>
                        <span className="font-mono text-purple-400 text-[9px]">{lead.pts}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-2 bg-zinc-900 rounded-lg text-center font-display font-bold text-[10px] text-white">
                  Join Room Now
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
