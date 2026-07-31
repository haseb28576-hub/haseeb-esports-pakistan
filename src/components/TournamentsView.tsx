import React, { useState, useRef, DragEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Calendar, 
  MapPin, 
  Users, 
  DollarSign, 
  Upload, 
  Check, 
  AlertTriangle, 
  X, 
  Copy, 
  Info,
  Smartphone,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { Tournament, Registration, UserProfile } from '../types';

interface TournamentsViewProps {
  tournaments: Tournament[];
  user: UserProfile | null;
  onRegister: (registration: Omit<Registration, "id" | "timestamp">) => Promise<void>;
  onNavigate: (tab: string) => void;
}

export default function TournamentsView({ tournaments, user, onRegister, onNavigate }: TournamentsViewProps) {
  const [selectedGame, setSelectedGame] = useState<'All' | 'Free Fire' | 'PUBG Mobile'>('All');
  const [selectedMode, setSelectedMode] = useState<'All' | 'Solo' | 'Duo' | 'Squad'>('All');
  const [activeTournament, setActiveTournament] = useState<Tournament | null>(null);
  const [rulesModal, setRulesModal] = useState<Tournament | null>(null);

  // Registration Form States
  const [fullName, setFullName] = useState(user?.displayName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [uid, setUid] = useState(user?.gameUid || '');
  const [teamName, setTeamName] = useState(user?.teamName || '');
  const [paymentMethod, setPaymentMethod] = useState<'JazzCash' | 'Easypaisa'>('JazzCash');
  const [trxId, setTrxId] = useState('');
  const [screenshotBase64, setScreenshotBase64] = useState<string | null>(null);
  
  // UI helper states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [copiedText, setCopiedText] = useState<'jazz' | 'ep' | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter tournaments
  const filteredTournaments = tournaments.filter(t => {
    const matchGame = selectedGame === 'All' || t.game === selectedGame;
    const matchMode = selectedMode === 'All' || t.mode === selectedMode;
    return matchGame && matchMode && t.status === 'upcoming';
  });

  const handleOpenRegistration = (t: Tournament) => {
    if (!user) {
      alert("Please log in or register your account to join tournaments!");
      onNavigate('profile');
      return;
    }
    setActiveTournament(t);
    // Pre-fill user data
    setFullName(user.displayName || '');
    setPhone(user.phone || '');
    setUid(user.gameUid || '');
    setTeamName(user.teamName || '');
    setTrxId('');
    setScreenshotBase64(null);
    setErrorMsg('');
    setIsSuccess(false);
  };

  const handleCopy = (num: string, type: 'jazz' | 'ep') => {
    navigator.clipboard.writeText(num);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Convert uploaded image file to Base64 for durable cloud storage / local persistence
  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg("Please upload an image file (PNG/JPG/JPEG) only!");
      return;
    }
    if (file.size > 2 * 1024 * 1024) { // 2MB limit
      setErrorMsg("Screenshot size is too big! Please upload an image smaller than 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setScreenshotBase64(reader.result as string);
      setErrorMsg('');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTournament) return;

    if (!fullName.trim() || !phone.trim() || !uid.trim() || !trxId.trim()) {
      setErrorMsg("Please fill in all required fields!");
      return;
    }

    if (activeTournament.mode !== 'Solo' && !teamName.trim()) {
      setErrorMsg("Team Name is required for Duo & Squad tournaments!");
      return;
    }

    if (!screenshotBase64) {
      setErrorMsg("Please upload your payment screenshot to verify payment!");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      await onRegister({
        tournamentId: activeTournament.id,
        tournamentTitle: activeTournament.title,
        userId: user!.uid,
        fullName,
        phone,
        game: activeTournament.game,
        gameUid: uid,
        teamName: activeTournament.mode === 'Solo' ? '' : teamName,
        paymentMethod,
        trxId,
        screenshotUrl: screenshotBase64,
        status: 'pending'
      });

      setIsSuccess(true);
      setTimeout(() => {
        setActiveTournament(null);
        setIsSuccess(false);
      }, 2500);
    } catch (e) {
      console.error(e);
      setErrorMsg("Registration failed. Please try again or contact support on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* Page Title & Stats banner */}
      <section className="text-center space-y-4 max-w-3xl mx-auto px-4 pt-4">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-400">
          <Sparkles className="w-3.5 h-3.5" />
          Active Pakistan Esports Tournaments
        </div>
        <h1 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white">
          JOIN <span className="text-purple-500 text-glow-purple">TOURNAMENTS</span>
        </h1>
        <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed">
          Check out our daily, weekly, and mega tournaments. Pick your mode, register with your squad, send the fee, and prove you are the number 1 squad in Pakistan!
        </p>
      </section>

      {/* Filters Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Game filters */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mr-2 hidden md:inline">Game:</span>
            <div className="grid grid-cols-3 gap-1 bg-zinc-950 p-1 rounded-xl w-full sm:w-auto border border-zinc-900">
              {['All', 'Free Fire', 'PUBG Mobile'].map((game) => (
                <button
                  key={game}
                  onClick={() => setSelectedGame(game as any)}
                  className={`px-4 py-2 rounded-lg text-xs font-display font-bold transition-all ${
                    selectedGame === game
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {game}
                </button>
              ))}
            </div>
          </div>

          {/* Mode filters */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mr-2 hidden md:inline">Mode:</span>
            <div className="grid grid-cols-4 gap-1 bg-zinc-950 p-1 rounded-xl w-full sm:w-auto border border-zinc-900">
              {['All', 'Solo', 'Duo', 'Squad'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setSelectedMode(mode as any)}
                  className={`px-3 py-2 rounded-lg text-xs font-display font-bold transition-all ${
                    selectedMode === mode
                      ? 'bg-amber-500 text-black shadow-lg'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Tournaments Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredTournaments.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center max-w-lg mx-auto space-y-4">
            <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto animate-bounce" />
            <h3 className="font-display font-bold text-xl text-white uppercase">No Active Matches Found</h3>
            <p className="font-sans text-sm text-gray-400">
              There are no {selectedGame !== 'All' ? selectedGame : ''} {selectedMode !== 'All' ? selectedMode : ''} upcoming matches listed at this second. Check back soon or contact support to request a match!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTournaments.map((t) => (
              <div 
                key={t.id} 
                className={`group relative rounded-2xl overflow-hidden bg-[#0c0c0e] border transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between ${
                  t.game === 'Free Fire' 
                    ? 'border-purple-900/30 hover:border-purple-500/50 box-glow-purple' 
                    : 'border-amber-900/30 hover:border-amber-500/50 box-glow-gold'
                }`}
              >
                
                {/* Image & Game Badge */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent z-10"></div>
                  <img 
                    src={t.image} 
                    alt={t.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
                    referrerPolicy="no-referrer"
                  />
                  <span className={`absolute top-4 left-4 z-20 px-3 py-1 rounded font-display font-black text-[10px] uppercase tracking-wider ${
                    t.game === 'Free Fire' 
                      ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]' 
                      : 'bg-amber-500 text-black shadow-[0_0_15px_rgba(234,179,8,0.5)]'
                  }`}>
                    {t.game}
                  </span>

                  <span className="absolute top-4 right-4 z-20 px-2.5 py-1 rounded bg-zinc-950/80 border border-zinc-800 font-mono text-[10px] font-bold text-zinc-300">
                    {t.mode}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-purple-300 transition-colors line-clamp-1">
                      {t.title}
                    </h3>

                    {/* Stats strip */}
                    <div className="grid grid-cols-2 gap-3 mt-4 text-xs font-sans text-gray-400">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-purple-400" />
                        <span>
                          {new Date(t.dateTime).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} at{' '}
                          {new Date(t.dateTime).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-amber-500" />
                        <span>Map: {t.map}</span>
                      </div>
                    </div>
                  </div>

                  {/* Pricing and Prize Pool area */}
                  <div className="pt-4 border-t border-zinc-900/80 flex items-center justify-between">
                    <div>
                      <span className="block font-mono text-[10px] text-gray-500 uppercase">Prize Pool</span>
                      <span className="font-display font-black text-xl text-glow-gold text-amber-400">
                        {t.prizePool.toLocaleString()} PKR
                      </span>
                    </div>
                    
                    <div className="text-right">
                      <span className="block font-mono text-[10px] text-gray-500 uppercase">Entry Fee</span>
                      <span className="font-display font-extrabold text-sm text-purple-300">
                        {t.entryFee === 0 ? 'FREE' : `${t.entryFee} PKR`}
                      </span>
                    </div>
                  </div>

                  {/* Slots left Bar */}
                  <div className="space-y-1 pt-1">
                    <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" /> Slots Left:
                      </span>
                      <span className="font-bold text-white">
                        {t.slotsLeft} / {t.maxPlayers}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          t.slotsLeft < 5 ? 'bg-red-500' : 'bg-gradient-to-r from-purple-500 to-amber-500'
                        }`}
                        style={{ width: `${((t.maxPlayers - t.slotsLeft) / t.maxPlayers) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => setRulesModal(t)}
                      className="flex-1 px-4 py-2.5 rounded-xl font-display text-xs font-bold uppercase text-gray-400 hover:text-white bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Info className="w-3.5 h-3.5" />
                      Rules
                    </button>

                    <button
                      onClick={() => handleOpenRegistration(t)}
                      disabled={t.slotsLeft === 0}
                      className={`flex-[2] px-4 py-2.5 rounded-xl font-display text-xs font-extrabold uppercase tracking-wide transition-all ${
                        t.slotsLeft === 0
                          ? 'bg-zinc-900 text-zinc-600 border border-zinc-800 cursor-not-allowed'
                          : t.game === 'Free Fire'
                          ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:scale-105 active:scale-95'
                          : 'bg-amber-500 hover:bg-amber-400 text-black font-black shadow-[0_0_15px_rgba(234,179,8,0.3)] hover:scale-105 active:scale-95'
                      }`}
                    >
                      {t.slotsLeft === 0 ? 'Full Slots' : 'Register Now'}
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>
        )}
      </section>

      {/* RULES MODAL */}
      <AnimatePresence>
        {rulesModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setRulesModal(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            ></motion.div>

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg glass-card rounded-2xl overflow-hidden shadow-2xl z-10 border border-purple-500/30"
            >
              
              {/* Header */}
              <div className="p-6 bg-gradient-to-r from-purple-900/30 to-zinc-950 border-b border-purple-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-400" />
                  <h3 className="font-display font-extrabold text-base text-white uppercase truncate max-w-[280px]">
                    {rulesModal.title} - Rules
                  </h3>
                </div>
                <button 
                  onClick={() => setRulesModal(null)}
                  className="p-1 rounded-lg hover:bg-zinc-900 text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Rules List */}
              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                <div className="p-3 bg-purple-950/20 rounded-xl border border-purple-500/20 flex items-center gap-3">
                  <Info className="w-5 h-5 text-purple-400 shrink-0" />
                  <span className="font-sans text-xs text-purple-200">
                    Please read and follow the tournament guidelines carefully. Admin decisions are final.
                  </span>
                </div>

                <div className="space-y-3">
                  {rulesModal.rules.map((rule, idx) => (
                    <div key={idx} className="flex gap-3 items-start p-3 rounded-lg bg-zinc-950/60 border border-zinc-900">
                      <span className="font-mono text-xs font-bold text-amber-400 shrink-0 mt-0.5">0{idx + 1}.</span>
                      <p className="font-sans text-xs text-gray-300 leading-relaxed">{rule}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Close Button */}
              <div className="p-4 bg-zinc-950/80 border-t border-zinc-900 flex justify-end">
                <button
                  onClick={() => setRulesModal(null)}
                  className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold uppercase tracking-wider"
                >
                  Understood
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* REGISTRATION MODAL WITH JAZZCASH / EASYPAISA INTEGRATION */}
      <AnimatePresence>
        {activeTournament && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { if (!isSubmitting) setActiveTournament(null); }}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            ></motion.div>

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl glass-card rounded-2xl overflow-hidden shadow-2xl z-10 border border-purple-500/30 flex flex-col max-h-[90vh]"
            >
              
              {/* Header */}
              <div className="p-6 bg-gradient-to-r from-purple-950/40 to-zinc-950 border-b border-purple-500/20 flex items-center justify-between shrink-0">
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-400 font-mono">Registration Portal</span>
                  <h3 className="font-display font-extrabold text-lg text-white uppercase mt-0.5 max-w-[400px] truncate">
                    {activeTournament.title}
                  </h3>
                </div>
                <button 
                  onClick={() => setActiveTournament(null)}
                  disabled={isSubmitting}
                  className="p-1 rounded-lg hover:bg-zinc-900 text-gray-400 hover:text-white disabled:opacity-50"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Success Screen */}
              {isSuccess ? (
                <div className="p-8 text-center space-y-4 my-auto flex flex-col justify-center items-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center text-green-400 animate-bounce">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-black text-2xl text-white uppercase">Registration Submitted!</h3>
                  <p className="font-sans text-gray-300 max-w-sm mx-auto text-sm">
                    Your registration request for <span className="text-purple-400 font-bold">{activeTournament.title}</span> has been received. Our admin team will verify the payment and publish your seat within 1 hour!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitRegistration} className="flex-1 overflow-y-auto p-6 space-y-6">
                  
                  {/* Step 1: Payment Instructions */}
                  <div className="space-y-3">
                    <h4 className="font-display font-bold text-xs uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                      <Smartphone className="w-4 h-4" />
                      Step 1: Send Entry Fee ({activeTournament.entryFee} PKR)
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* JazzCash Box */}
                      <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 flex flex-col justify-between space-y-3 relative overflow-hidden group">
                        <div className="absolute top-2 right-2 text-[10px] font-mono text-purple-400 font-black tracking-widest bg-purple-900/30 px-1.5 py-0.5 rounded uppercase">JazzCash</div>
                        <div>
                          <span className="block text-[10px] font-mono text-gray-500 uppercase">Account Holder</span>
                          <span className="font-display font-bold text-sm text-white">Haseeb Ur Rehman</span>
                        </div>
                        <div className="flex items-center justify-between bg-black/40 px-3 py-2 rounded-lg border border-purple-500/10">
                          <span className="font-mono text-sm text-purple-300 font-bold">0348-1549420</span>
                          <button
                            type="button"
                            onClick={() => handleCopy("03481549420", "jazz")}
                            className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 text-gray-400 hover:text-white transition-all"
                            title="Copy number"
                          >
                            {copiedText === 'jazz' ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {/* Easypaisa Box */}
                      <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 flex flex-col justify-between space-y-3 relative overflow-hidden group">
                        <div className="absolute top-2 right-2 text-[10px] font-mono text-amber-400 font-black tracking-widest bg-amber-950/30 px-1.5 py-0.5 rounded uppercase">Easypaisa</div>
                        <div>
                          <span className="block text-[10px] font-mono text-gray-500 uppercase">Account Holder</span>
                          <span className="font-display font-bold text-sm text-white">Haseeb Ur Rehman</span>
                        </div>
                        <div className="flex items-center justify-between bg-black/40 px-3 py-2 rounded-lg border border-amber-500/10">
                          <span className="font-mono text-sm text-amber-300 font-bold">0348-1549420</span>
                          <button
                            type="button"
                            onClick={() => handleCopy("03481549420", "ep")}
                            className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 text-gray-400 hover:text-white transition-all"
                            title="Copy number"
                          >
                            {copiedText === 'ep' ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-900 text-[11px] font-sans text-gray-400 leading-relaxed">
                      ⚠️ <strong className="text-white">Note:</strong> Pay exactly <strong className="text-amber-400">{activeTournament.entryFee} PKR</strong> from your Easypaisa/JazzCash app to the number above. Keep a screenshot of your receipt and enter the correct Trx ID below.
                    </div>
                  </div>

                  {/* Step 2: Player details Form */}
                  <div className="space-y-4">
                    <h4 className="font-display font-bold text-xs uppercase tracking-wider text-purple-400">
                      Step 2: Enter Player & Transaction Details
                    </h4>

                    {errorMsg && (
                      <div className="p-3.5 bg-red-950/30 border border-red-500/30 rounded-xl flex items-center gap-2.5 text-xs text-red-400 font-sans">
                        <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">Full Name <span className="text-purple-500">*</span></label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl px-4 py-3 text-sm text-white font-sans outline-none"
                          placeholder="Your real name"
                          required
                        />
                      </div>

                      {/* Mobile Number */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">WhatsApp / Mobile <span className="text-purple-500">*</span></label>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl px-4 py-3 text-sm text-white font-sans outline-none"
                          placeholder="e.g., 03001234567"
                          required
                        />
                      </div>

                      {/* Game UID */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                          In-Game Player UID <span className="text-purple-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={uid}
                          onChange={(e) => setUid(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl px-4 py-3 text-sm text-white font-sans outline-none"
                          placeholder="e.g., 2847194812"
                          required
                        />
                      </div>

                      {/* Team Name */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wide flex justify-between">
                          <span>Team / Clan Name {activeTournament.mode !== 'Solo' && <span className="text-purple-500">*</span>}</span>
                          <span className="text-[9px] text-gray-500 uppercase font-sans">({activeTournament.mode} Match)</span>
                        </label>
                        <input
                          type="text"
                          value={teamName}
                          onChange={(e) => setTeamName(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl px-4 py-3 text-sm text-white font-sans outline-none disabled:opacity-50"
                          placeholder={activeTournament.mode === 'Solo' ? 'e.g., Zain Esports (Optional)' : 'Required for Duo/Squad'}
                          required={activeTournament.mode !== 'Solo'}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Payment Method */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">Payment Method <span className="text-purple-500">*</span></label>
                        <div className="grid grid-cols-2 gap-2">
                          {(['JazzCash', 'Easypaisa'] as const).map((method) => (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setPaymentMethod(method)}
                              className={`py-3 rounded-xl font-display text-xs font-bold uppercase border transition-all ${
                                paymentMethod === method
                                  ? 'bg-purple-950/40 border-purple-500 text-purple-400'
                                  : 'bg-zinc-950 border-zinc-800 text-gray-400 hover:text-white'
                              }`}
                            >
                              {method}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Trx ID */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">Transaction ID (Trx ID) <span className="text-purple-500">*</span></label>
                        <input
                          type="text"
                          value={trxId}
                          onChange={(e) => setTrxId(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl px-4 py-3 text-sm text-white font-mono outline-none"
                          placeholder="e.g., 20184719401"
                          required
                        />
                      </div>
                    </div>

                    {/* Screenshot drag and drop - satisfied Usability patterns */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                        Payment Screenshot Upload <span className="text-purple-500">*</span>
                      </label>
                      
                      <div 
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center space-y-2 ${
                          isDragging 
                            ? 'border-purple-500 bg-purple-950/10' 
                            : screenshotBase64 
                            ? 'border-green-500/50 bg-green-950/5' 
                            : 'border-zinc-800 bg-zinc-950 hover:bg-zinc-900/50 hover:border-purple-500/30'
                        }`}
                      >
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          accept="image/*"
                          className="hidden"
                        />

                        {screenshotBase64 ? (
                          <div className="flex flex-col items-center space-y-2">
                            <div className="w-16 h-16 rounded overflow-hidden border border-green-500/30 relative">
                              <img src={screenshotBase64} alt="Screenshot preview" className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setScreenshotBase64(null); }}
                                className="absolute top-0 right-0 p-0.5 bg-red-600 text-white rounded-full"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="font-mono text-xs text-green-400 flex items-center gap-1 font-bold">
                              <Check className="w-3.5 h-3.5" /> Screenshot Loaded
                            </span>
                            <span className="font-sans text-[10px] text-gray-500">Click or drag and drop to replace</span>
                          </div>
                        ) : (
                          <>
                            <Upload className="w-8 h-8 text-purple-400 animate-pulse" />
                            <span className="block font-display font-bold text-xs text-white uppercase">
                              Drag & Drop Receipt or Click to Upload
                            </span>
                            <span className="block font-sans text-[10px] text-gray-500">
                              Supports PNG, JPG, JPEG (Max 2MB)
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                  </div>

                  {/* Submission buttons */}
                  <div className="pt-4 border-t border-zinc-900 shrink-0 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTournament(null)}
                      disabled={isSubmitting}
                      className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 font-display text-xs font-bold uppercase text-gray-400 hover:text-white transition-all disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-500 hover:to-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.3)] font-display text-xs font-black uppercase text-white tracking-wider flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 hover:scale-[1.02]"
                    >
                      {isSubmitting ? 'Registering...' : 'Submit Registration'}
                    </button>
                  </div>

                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
