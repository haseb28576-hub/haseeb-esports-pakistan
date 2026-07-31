import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Radio, 
  Clock, 
  Key, 
  Lock, 
  CheckCircle, 
  AlertTriangle, 
  Copy, 
  Check, 
  Tv, 
  Play,
  Gamepad2
} from 'lucide-react';
import { Tournament, Registration, UserProfile } from '../types';

interface LiveMatchesViewProps {
  tournaments: Tournament[];
  registrations: Registration[];
  user: UserProfile | null;
  onNavigate: (tab: string) => void;
}

export default function LiveMatchesView({ tournaments, registrations, user, onNavigate }: LiveMatchesViewProps) {
  const [copiedType, setCopiedType] = useState<'id' | 'pass' | null>(null);

  // Get ongoing or upcoming tournaments
  const liveTournaments = tournaments.filter(t => t.status === 'ongoing' || t.status === 'upcoming');

  // Helper to check if current user is registered & verified for a specific tournament
  const getUserVerificationStatus = (tournamentId: string) => {
    if (!user) return 'unauthenticated';
    const reg = registrations.find(r => r.tournamentId === tournamentId && r.userId === user.uid);
    if (!reg) return 'unregistered';
    return reg.status; // 'pending' | 'verified' | 'rejected'
  };

  const handleCopyText = (text: string, type: 'id' | 'pass') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* Title */}
      <section className="text-center space-y-4 max-w-3xl mx-auto px-4 pt-4">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold text-purple-400">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          Live Room ID & Match Stream Area
        </div>
        <h1 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white">
          LIVE <span className="text-amber-400 text-glow-gold">MATCHES</span>
        </h1>
        <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed">
          See matches happening right now, get your custom Room ID and Password (for registered players), or stream live results.
        </p>
      </section>

      {/* Grid of Matches */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {liveTournaments.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center max-w-lg mx-auto space-y-4">
            <Radio className="w-12 h-12 text-gray-500 mx-auto" />
            <h3 className="font-display font-bold text-xl text-white uppercase">No Ongoing or Live Matches</h3>
            <p className="font-sans text-sm text-gray-400">
              There are no matches scheduled for today yet. Explore our upcoming registrations under the Tournaments section!
            </p>
            <button
              onClick={() => onNavigate('tournaments')}
              className="px-6 py-3 rounded-xl bg-purple-600 text-white font-display text-xs font-bold uppercase hover:bg-purple-500"
            >
              Explore Tournaments
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {liveTournaments.map((t) => {
              const status = getUserVerificationStatus(t.id);
              const isVerified = status === 'verified';
              
              return (
                <div 
                  key={t.id} 
                  className={`glass-card rounded-2xl overflow-hidden border flex flex-col justify-between relative ${
                    t.status === 'ongoing' 
                      ? 'border-amber-500/30' 
                      : 'border-purple-500/20'
                  }`}
                >
                  
                  {/* Streaming Header Indicator */}
                  <div className="px-6 py-4 bg-zinc-950/80 border-b border-zinc-900 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {t.status === 'ongoing' ? (
                        <>
                          <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping"></span>
                          <span className="font-display font-black text-xs text-red-500 uppercase tracking-widest">ONGOING NOW</span>
                        </>
                      ) : (
                        <>
                          <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                          <span className="font-display font-black text-xs text-purple-400 uppercase tracking-widest">UPCOMING</span>
                        </>
                      )}
                    </div>
                    
                    <span className="font-mono text-[10px] text-gray-500 font-bold uppercase">
                      {t.game} ({t.mode})
                    </span>
                  </div>

                  {/* Match Banner Display */}
                  <div className="relative h-44 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
                    <img src={t.image} alt={t.title} className="w-full h-full object-cover opacity-50" />
                    <div className="absolute bottom-4 left-6 z-20">
                      <h3 className="font-display font-bold text-xl text-white tracking-tight">{t.title}</h3>
                      <p className="font-sans text-xs text-gray-400 mt-1 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-purple-400" />
                        Scheduled: {new Date(t.dateTime).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })} at{' '}
                        {new Date(t.dateTime).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>

                  {/* Room ID section with security overlay */}
                  <div className="p-6 space-y-6">
                    
                    {/* Security box description */}
                    <div className="space-y-3">
                      <h4 className="font-display font-bold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                        <Key className="w-4 h-4" /> Secure Room details
                      </h4>
                      
                      {isVerified ? (
                        // Verified User sees the credentials
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          
                          {/* Room ID */}
                          <div className="p-4 rounded-xl bg-green-950/20 border border-green-500/30 flex flex-col justify-between space-y-2">
                            <div>
                              <span className="block text-[9px] font-mono text-gray-500 uppercase">ROOM ID</span>
                              <span className="font-mono font-extrabold text-lg text-green-400 tracking-wider">
                                {t.roomId || 'Wait for Admin'}
                              </span>
                            </div>
                            {t.roomId && (
                              <button
                                onClick={() => handleCopyText(t.roomId!, 'id')}
                                className="px-3 py-1.5 rounded-lg bg-green-500/10 hover:bg-green-500/20 text-green-400 font-display text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all"
                              >
                                {copiedType === 'id' ? (
                                  <>
                                    <Check className="w-3 h-3 text-green-400" /> Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" /> Copy ID
                                  </>
                                )}
                              </button>
                            )}
                          </div>

                          {/* Room Password */}
                          <div className="p-4 rounded-xl bg-green-950/20 border border-green-500/30 flex flex-col justify-between space-y-2">
                            <div>
                              <span className="block text-[9px] font-mono text-gray-500 uppercase">ROOM PASSWORD</span>
                              <span className="font-mono font-extrabold text-lg text-green-400 tracking-wider">
                                {t.roomPassword || 'Wait for Admin'}
                              </span>
                            </div>
                            {t.roomPassword && (
                              <button
                                onClick={() => handleCopyText(t.roomPassword!, 'pass')}
                                className="px-3 py-1.5 rounded-lg bg-green-500/10 hover:bg-green-500/20 text-green-400 font-display text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all"
                              >
                                {copiedType === 'pass' ? (
                                  <>
                                    <Check className="w-3 h-3 text-green-400" /> Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" /> Copy Password
                                  </>
                                )}
                              </button>
                            )}
                          </div>

                        </div>
                      ) : (
                        // Locked screen based on registration status
                        <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-900 flex flex-col items-center text-center space-y-4">
                          <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                            <Lock className="w-5 h-5 text-gray-500" />
                          </div>

                          {status === 'unauthenticated' ? (
                            <div className="space-y-2">
                              <p className="font-display font-bold text-xs uppercase text-white">Login Required</p>
                              <p className="font-sans text-[11px] text-gray-500 max-w-xs">
                                Room ID and Password are protected. Please login and register for this match to unlock room credentials.
                              </p>
                              <button
                                onClick={() => onNavigate('profile')}
                                className="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-display text-[10px] font-bold uppercase"
                              >
                                Login now
                              </button>
                            </div>
                          ) : status === 'unregistered' ? (
                            <div className="space-y-2">
                              <p className="font-display font-bold text-xs uppercase text-white">You are not registered</p>
                              <p className="font-sans text-[11px] text-gray-500 max-w-xs">
                                Room details are strictly visible to registered players. Register now before slots close!
                              </p>
                              <button
                                onClick={() => onNavigate('tournaments')}
                                className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-display text-[10px] font-extrabold uppercase"
                              >
                                Register Match
                              </button>
                            </div>
                          ) : status === 'pending' ? (
                            <div className="space-y-2">
                              <p className="font-display font-bold text-xs uppercase text-amber-400 flex items-center justify-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-amber-500 animate-spin" /> Verification Pending
                              </p>
                              <p className="font-sans text-[11px] text-gray-500 max-w-xs">
                                Your payment is being verified by our admin. Once approved, the Room ID will automatically unlock here.
                              </p>
                              <button
                                onClick={() => onNavigate('contact')}
                                className="text-[10px] text-purple-400 hover:underline font-bold"
                              >
                                Contact WhatsApp Support
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <p className="font-display font-bold text-xs uppercase text-red-500">Registration Rejected</p>
                              <p className="font-sans text-[11px] text-gray-500 max-w-xs">
                                Your transaction was rejected. Please contact support immediately to fix transaction screenshot or TRX ID.
                              </p>
                            </div>
                          )}

                        </div>
                      )}
                    </div>

                    {/* Room details status advisory */}
                    <div className="p-3 bg-purple-950/10 rounded-lg border border-purple-950/30 flex gap-2.5 items-start">
                      <AlertTriangle className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <p className="font-sans text-[11px] text-gray-400 leading-relaxed">
                        Room ID and Password are shared precisely <strong className="text-white">15 minutes before the match start time</strong>. Please copy details, enter the game lobby, and ensure you join under your designated slot. DO NOT share these details, otherwise your account will be permanently banned.
                      </p>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Embedded Stream Card for visual Esports polish */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="glass-card rounded-2xl overflow-hidden border border-purple-500/20">
          <div className="p-6 bg-zinc-950/80 border-b border-zinc-900 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Tv className="w-5 h-5 text-amber-400" />
              <h3 className="font-display font-extrabold text-sm uppercase text-white tracking-wider">
                MATCH LIVE STREAM CAST
              </h3>
            </div>
            <span className="px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 font-mono text-[9px] font-bold text-amber-400">
              YOUTUBE / FACEBOOK
            </span>
          </div>

          <div className="relative aspect-video bg-zinc-950 flex flex-col items-center justify-center p-8 text-center space-y-4">
            {/* Visual Screen Cover */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-20 filter grayscale"></div>
            
            <div className="relative w-16 h-16 rounded-full bg-purple-600 hover:bg-purple-500 flex items-center justify-center text-white cursor-pointer transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(168,85,247,0.4)] z-10">
              <Play className="w-6 h-6 fill-white ml-1" />
            </div>

            <div className="relative z-10 space-y-2">
              <h4 className="font-display font-bold text-base text-white uppercase">Watch Live Matches</h4>
              <p className="font-sans text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                Tune in to live shoutcasting and matches on our official YouTube/Facebook channel during the championship match hours!
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
