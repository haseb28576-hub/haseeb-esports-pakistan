import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  ShieldCheck, 
  Users, 
  Plus, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  AlertTriangle, 
  Calendar, 
  Key, 
  Image,
  DollarSign,
  Award,
  Bell,
  Gamepad,
  Sparkles
} from 'lucide-react';
import { Tournament, Registration, MatchResult, Announcement, LeaderboardEntry } from '../types';
import { 
  addOrUpdateTournament, 
  updateRegistrationStatus, 
  saveMatchResult, 
  addAnnouncement,
  getTournaments,
  getRegistrations,
  updateLeaderboardEntry
} from '../firebaseService';

interface AdminPanelProps {
  tournaments: Tournament[];
  registrations: Registration[];
  onRefreshData: () => Promise<void>;
}

export default function AdminPanel({ tournaments, registrations, onRefreshData }: AdminPanelProps) {
  const [activeSubTab, setActiveSubTab] = useState<'verify' | 'tournaments' | 'results' | 'announce'>('verify');
  
  // Create / Edit Tournament States
  const [isEditing, setIsEditing] = useState(false);
  const [tId, setTId] = useState('');
  const [tTitle, setTTitle] = useState('');
  const [tGame, setTGame] = useState<'Free Fire' | 'PUBG Mobile'>('Free Fire');
  const [tMode, setTMode] = useState<'Solo' | 'Duo' | 'Squad'>('Solo');
  const [tDateTime, setTDateTime] = useState('');
  const [tEntryFee, setTEntryFee] = useState(100);
  const [tPrizePool, setTPrizePool] = useState(10000);
  const [tImage, setTImage] = useState('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600');
  const [tStatus, setTStatus] = useState<'upcoming' | 'ongoing' | 'completed'>('upcoming');
  const [tMap, setTMap] = useState('Bermuda');
  const [tRoomId, setTRoomId] = useState('');
  const [tRoomPass, setTRoomPass] = useState('');

  // Standings / Results States
  const [resTournamentId, setResTournamentId] = useState('');
  const [winner1Name, setWinner1Name] = useState('');
  const [winner1Kills, setWinner1Kills] = useState(0);
  const [winner1Points, setWinner1Points] = useState(0);
  const [winner1Prize, setWinner1Prize] = useState('');

  const [winner2Name, setWinner2Name] = useState('');
  const [winner2Kills, setWinner2Kills] = useState(0);
  const [winner2Points, setWinner2Points] = useState(0);
  const [winner2Prize, setWinner2Prize] = useState('');

  const [winner3Name, setWinner3Name] = useState('');
  const [winner3Kills, setWinner3Kills] = useState(0);
  const [winner3Points, setWinner3Points] = useState(0);
  const [winner3Prize, setWinner3Prize] = useState('');

  // Announcement States
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');

  // UI helpers
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [selectedReceipt, setSelectedReceipt] = useState<string | null>(null);

  // Auto-fill result selection
  useEffect(() => {
    if (tournaments.length > 0 && !resTournamentId) {
      setResTournamentId(tournaments[0].id);
    }
  }, [tournaments]);

  const showMsg = (text: string, type: 'success' | 'error' = 'success') => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg({ type: '', text: '' }), 4000);
  };

  // 1. Verify payment status
  const handleVerifyPayment = async (regId: string, status: 'verified' | 'rejected') => {
    try {
      await updateRegistrationStatus(regId, status);
      
      // Update local leaderboard entry if verified
      if (status === 'verified') {
        const reg = registrations.find(r => r.id === regId);
        if (reg) {
          // Add default entry to leaderboard if verified
          const entry: LeaderboardEntry = {
            id: 'lead_' + Math.random().toString(36).substring(2, 7),
            name: reg.fullName,
            teamName: reg.teamName || 'Clan Player',
            matchesPlayed: 1,
            wins: 0,
            totalKills: 0,
            points: 10 // default welcome participation points
          };
          await updateLeaderboardEntry(entry);
        }
      }

      showMsg(`Registration has been marked as ${status}!`);
      await onRefreshData();
    } catch (e) {
      console.error(e);
      showMsg("Failed to verify registration.", "error");
    }
  };

  // 2. Add / Edit Tournament
  const handleSaveTournament = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tTitle.trim() || !tDateTime.trim() || !tMap.trim()) {
      showMsg("Please fill in all tournament details!", "error");
      return;
    }

    const finalId = tId || "t_" + Math.random().toString(36).substring(2, 11);
    const rules = tGame === 'Free Fire' 
      ? [
          "No hacks or third-party tools allowed. Instant ban.",
          "Teaming up with other players will result in disqualification.",
          "Ensure you use your registered in-game UID.",
          "Be ready in-game 10 minutes before the starting time."
        ]
      : [
          "Emulator players strictly prohibited in mobile league.",
          "Stream sniping is forbidden and results in squad ban.",
          "Lobby room starts precisely at scheduled time."
        ];

    const currentT = tournaments.find(x => x.id === finalId);

    const tournamentData: Tournament = {
      id: finalId,
      title: tTitle,
      game: tGame,
      mode: tMode,
      dateTime: tDateTime,
      entryFee: Number(tEntryFee),
      prizePool: Number(tPrizePool),
      image: tImage,
      status: tStatus,
      roomId: tRoomId || undefined,
      roomPassword: tRoomPass || undefined,
      registeredPlayersCount: currentT ? currentT.registeredPlayersCount : 0,
      maxPlayers: tMode === 'Solo' ? 100 : tMode === 'Duo' ? 50 : 25,
      slotsLeft: currentT ? currentT.slotsLeft : (tMode === 'Solo' ? 100 : tMode === 'Duo' ? 50 : 25),
      map: tMap,
      rules
    };

    try {
      await addOrUpdateTournament(tournamentData);
      showMsg("Tournament saved successfully!");
      setIsEditing(false);
      clearTournamentFields();
      await onRefreshData();
    } catch (e) {
      console.error(e);
      showMsg("Failed to save tournament.", "error");
    }
  };

  const clearTournamentFields = () => {
    setTId('');
    setTTitle('');
    setTDateTime('');
    setTEntryFee(100);
    setTPrizePool(10000);
    setTMap('Bermuda');
    setTRoomId('');
    setTRoomPass('');
    setTStatus('upcoming');
  };

  const handleEditClick = (t: Tournament) => {
    setTId(t.id);
    setTTitle(t.title);
    setTGame(t.game);
    setTMode(t.mode);
    setTDateTime(t.dateTime);
    setTEntryFee(t.entryFee);
    setTPrizePool(t.prizePool);
    setTImage(t.image);
    setTStatus(t.status);
    setTMap(t.map);
    setTRoomId(t.roomId || '');
    setTRoomPass(t.roomPassword || '');
    setIsEditing(true);
  };

  // 3. Publish results
  const handlePublishResults = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resTournamentId || !winner1Name.trim()) {
      showMsg("Please enter at least the 1st place winner details!", "error");
      return;
    }

    const t = tournaments.find(x => x.id === resTournamentId);
    if (!t) return;

    const winners = [
      { rank: 1, teamName: winner1Name, playerNames: winner1Name, kills: Number(winner1Kills), points: Number(winner1Points), prize: winner1Prize || `${t.prizePool * 0.5} PKR` }
    ];

    if (winner2Name.trim()) {
      winners.push({ rank: 2, teamName: winner2Name, playerNames: winner2Name, kills: Number(winner2Kills), points: Number(winner2Points), prize: winner2Prize || `${t.prizePool * 0.3} PKR` });
    }

    if (winner3Name.trim()) {
      winners.push({ rank: 3, teamName: winner3Name, playerNames: winner3Name, kills: Number(winner3Kills), points: Number(winner3Points), prize: winner3Prize || `${t.prizePool * 0.2} PKR` });
    }

    const resId = "res_" + resTournamentId;
    const resultData: MatchResult = {
      id: resId,
      tournamentId: resTournamentId,
      tournamentTitle: t.title,
      game: t.game,
      dateTime: new Date().toISOString().split('T')[0],
      winners
    };

    try {
      await saveMatchResult(resultData);
      
      // Update tournament status to completed
      await addOrUpdateTournament({
        ...t,
        status: 'completed'
      });

      showMsg("Match results published and tournament closed!");
      setWinner1Name(''); setWinner1Kills(0); setWinner1Points(0); setWinner1Prize('');
      setWinner2Name(''); setWinner2Kills(0); setWinner2Points(0); setWinner2Prize('');
      setWinner3Name(''); setWinner3Kills(0); setWinner3Points(0); setWinner3Prize('');
      await onRefreshData();
    } catch (e) {
      console.error(e);
      showMsg("Failed to publish results.", "error");
    }
  };

  // 4. Create Announcement
  const handleAnnounce = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) {
      showMsg("Please enter both title and content!", "error");
      return;
    }

    const annId = "ann_" + Math.random().toString(36).substring(2, 11);
    const newAnn: Announcement = {
      id: annId,
      title: annTitle,
      content: annContent,
      dateTime: new Date().toISOString()
    };

    try {
      await addAnnouncement(newAnn);
      showMsg("Announcement broadcasted live on home page!");
      setAnnTitle('');
      setAnnContent('');
      await onRefreshData();
    } catch (e) {
      console.error(e);
      showMsg("Failed to send announcement.", "error");
    }
  };

  const pendingRegistrations = registrations.filter(r => r.status === 'pending');

  return (
    <div className="space-y-12 pb-16">
      
      {/* Title */}
      <section className="text-center space-y-4 max-w-3xl mx-auto px-4 pt-4">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-xs font-bold text-amber-400">
          <Sparkles className="w-4 h-4 text-glow-gold text-amber-400" />
          Haseeb Esports Pakistan Admin Core
        </div>
        <h1 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white">
          ADMIN <span className="text-purple-500 text-glow-purple">PANEL</span>
        </h1>
        <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed">
          Manage your tournaments, approve team payments, set room codes, publish results, and post live announcements.
        </p>
      </section>

      {/* Admin tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Status notification */}
        {statusMsg.text && (
          <div className={`p-4 rounded-xl mb-6 border font-sans text-xs flex items-center gap-2.5 ${
            statusMsg.type === 'success' 
              ? 'bg-green-950/20 border-green-500/30 text-green-400' 
              : 'bg-red-950/20 border-red-500/30 text-red-400'
          }`}>
            <AlertTriangle className="w-4.5 h-4.5" />
            <span>{statusMsg.text}</span>
          </div>
        )}

        <div className="glass-card rounded-2xl p-4 flex flex-wrap gap-2 justify-center md:justify-start">
          {[
            { id: 'verify', label: `Verify Payments (${pendingRegistrations.length})`, icon: ShieldCheck },
            { id: 'tournaments', label: 'Manage Tournaments', icon: Gamepad },
            { id: 'results', label: 'Publish Results', icon: Trophy },
            { id: 'announce', label: 'Platform Broadcast', icon: Bell },
          ].map((sub) => {
            const Icon = sub.icon;
            const isActive = activeSubTab === sub.id;
            return (
              <button
                key={sub.id}
                onClick={() => setActiveSubTab(sub.id as any)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-display text-xs font-bold uppercase transition-all ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white bg-zinc-950 hover:bg-zinc-900 border border-zinc-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                {sub.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Sub Tabs Contents */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TAB 1: VERIFY PAYMENTS */}
        {activeSubTab === 'verify' && (
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6 border border-purple-500/10">
              <h3 className="font-display font-bold text-base text-white uppercase mb-4 flex items-center gap-2">
                Pending Team Registrations
              </h3>

              {pendingRegistrations.length === 0 ? (
                <div className="py-12 text-center text-gray-500 font-sans text-xs">
                  ✨ No pending registrations to verify! Outstanding job maintaining the queue.
                </div>
              ) : (
                <div className="space-y-4">
                  {pendingRegistrations.map((reg) => (
                    <div key={reg.id} className="p-5 rounded-xl bg-zinc-950/80 border border-zinc-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                      
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-purple-900/40 text-[9px] font-mono font-bold text-purple-300">
                            {reg.game}
                          </span>
                          <span className="font-mono text-xs text-gray-500 font-bold">
                            Reg ID: {reg.id}
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-base text-white">
                          {reg.fullName}
                        </h4>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1 text-xs text-gray-400 font-sans">
                          <div>
                            <span className="block text-[10px] text-gray-500 uppercase">UID</span>
                            <span className="font-mono font-bold text-zinc-300">{reg.gameUid}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-gray-500 uppercase">WhatsApp</span>
                            <span className="text-zinc-300">{reg.phone}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-gray-500 uppercase">Team Name</span>
                            <span className="text-zinc-300">{reg.teamName || 'Solo'}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-gray-500 uppercase">Method</span>
                            <span className="font-bold text-amber-400">{reg.paymentMethod}</span>
                          </div>
                        </div>

                        <div className="pt-2 flex items-center gap-2">
                          <span className="text-xs text-gray-500 font-sans">Trx ID:</span>
                          <span className="font-mono text-xs font-bold text-purple-400 bg-purple-950/20 px-2 py-0.5 rounded border border-purple-500/10">
                            {reg.trxId}
                          </span>
                        </div>
                      </div>

                      {/* Right actions: view receipt, accept, reject */}
                      <div className="flex items-center gap-3 shrink-0 w-full md:w-auto border-t md:border-t-0 border-zinc-900 pt-4 md:pt-0">
                        {reg.screenshotUrl && (
                          <button
                            onClick={() => setSelectedReceipt(reg.screenshotUrl!)}
                            className="px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-gray-400 hover:text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                          >
                            <Image className="w-4 h-4 text-purple-400" />
                            Receipt
                          </button>
                        )}

                        <button
                          onClick={() => handleVerifyPayment(reg.id, 'verified')}
                          className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1"
                        >
                          <Check className="w-4 h-4" /> Approve
                        </button>

                        <button
                          onClick={() => handleVerifyPayment(reg.id, 'rejected')}
                          className="px-4 py-2 rounded-lg bg-red-950/40 hover:bg-red-900 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1"
                        >
                          <X className="w-4 h-4" /> Reject
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: MANAGE TOURNAMENTS */}
        {activeSubTab === 'tournaments' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Create / Edit Form */}
            <div className="lg:col-span-1 glass-card rounded-2xl p-6 border border-purple-500/10">
              <h3 className="font-display font-bold text-sm text-white uppercase mb-4 pb-2 border-b border-zinc-900">
                {isEditing ? '⚡ Edit Tournament' : '➕ Create Tournament'}
              </h3>

              <form onSubmit={handleSaveTournament} className="space-y-4 text-xs font-sans">
                
                {/* Title */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Match Title</label>
                  <input
                    type="text"
                    value={tTitle}
                    onChange={(e) => setTTitle(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 rounded-lg px-3.5 py-2.5 text-xs text-white"
                    placeholder="e.g., Free Fire Clash Squad PK"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Game */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Game Selection</label>
                    <select
                      value={tGame}
                      onChange={(e) => setTGame(e.target.value as any)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2.5 text-xs text-white"
                    >
                      <option value="Free Fire">Free Fire</option>
                      <option value="PUBG Mobile">PUBG Mobile</option>
                    </select>
                  </div>

                  {/* Mode */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Mode</label>
                    <select
                      value={tMode}
                      onChange={(e) => setTMode(e.target.value as any)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2.5 text-xs text-white"
                    >
                      <option value="Solo">Solo</option>
                      <option value="Duo">Duo</option>
                      <option value="Squad">Squad</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Map */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Map Name</label>
                    <input
                      type="text"
                      value={tMap}
                      onChange={(e) => setTMap(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 rounded-lg px-3.5 py-2.5 text-xs text-white"
                      placeholder="e.g., Bermuda"
                      required
                    />
                  </div>

                  {/* Date/Time */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Schedule</label>
                    <input
                      type="datetime-local"
                      value={tDateTime}
                      onChange={(e) => setTDateTime(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 rounded-lg px-3.5 py-2 text-xs text-white"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Fee */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Entry Fee (PKR)</label>
                    <input
                      type="number"
                      value={tEntryFee}
                      onChange={(e) => setTEntryFee(Number(e.target.value))}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 rounded-lg px-3.5 py-2.5 text-xs text-white"
                      required
                    />
                  </div>

                  {/* Prize pool */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Prize Pool (PKR)</label>
                    <input
                      type="number"
                      value={tPrizePool}
                      onChange={(e) => setTPrizePool(Number(e.target.value))}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 rounded-lg px-3.5 py-2.5 text-xs text-white"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Status */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Status</label>
                    <select
                      value={tStatus}
                      onChange={(e) => setTStatus(e.target.value as any)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2.5 text-xs text-white"
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="ongoing">Ongoing (Live)</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  {/* Image link */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Cover Image link</label>
                    <input
                      type="text"
                      value={tImage}
                      onChange={(e) => setTImage(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 rounded-lg px-3.5 py-2.5 text-xs text-white"
                      required
                    />
                  </div>
                </div>

                {/* Secure Room details */}
                <div className="p-3 bg-zinc-950 rounded-xl border border-purple-500/10 space-y-3 pt-4">
                  <div className="text-[10px] font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1">
                    <Key className="w-3.5 h-3.5" /> Secure Room credentials
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[9px] text-gray-500 uppercase">Room ID</label>
                      <input
                        type="text"
                        value={tRoomId}
                        onChange={(e) => setTRoomId(e.target.value)}
                        className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5 font-mono text-xs text-white"
                        placeholder="e.g., 7394819"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-gray-500 uppercase">Password</label>
                      <input
                        type="text"
                        value={tRoomPass}
                        onChange={(e) => setTRoomPass(e.target.value)}
                        className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5 font-mono text-xs text-white"
                        placeholder="e.g., ffpass123"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => { setIsEditing(false); clearTournamentFields(); }}
                      className="flex-1 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-gray-400 hover:text-white"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    type="submit"
                    className="flex-[2] py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold"
                  >
                    {isEditing ? 'Save Changes' : 'Publish Match'}
                  </button>
                </div>

              </form>
            </div>

            {/* List of current tournaments */}
            <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-purple-500/10">
              <h3 className="font-display font-bold text-sm text-white uppercase mb-4">
                Active & Past Matches List
              </h3>

              <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                {tournaments.map((t) => (
                  <div key={t.id} className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-900 flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          t.game === 'Free Fire' ? 'bg-purple-900/30 text-purple-400' : 'bg-amber-950/30 text-amber-400'
                        }`}>
                          {t.game}
                        </span>
                        <span className="font-mono text-[10px] text-gray-500">
                          {t.mode} • Map: {t.map}
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-sm text-white mt-1.5">{t.title}</h4>
                      <p className="text-[11px] font-sans text-gray-500 mt-1">
                        Slots registered: {t.registeredPlayersCount} / {t.maxPlayers} • Status: <strong className="uppercase text-purple-400">{t.status}</strong>
                      </p>
                    </div>

                    <button
                      onClick={() => handleEditClick(t)}
                      className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-gray-400 hover:text-white"
                      title="Edit Match Details"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: PUBLISH RESULTS */}
        {activeSubTab === 'results' && (
          <div className="max-w-2xl mx-auto glass-card rounded-2xl p-6 border border-purple-500/10">
            <h3 className="font-display font-bold text-sm text-white uppercase mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" /> Publish Match Winners & Standings
            </h3>

            <form onSubmit={handlePublishResults} className="space-y-6 text-xs font-sans">
              
              {/* Select Tournament */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Select Match</label>
                <select
                  value={resTournamentId}
                  onChange={(e) => setResTournamentId(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-3 text-xs text-white"
                >
                  {tournaments.map((t) => (
                    <option key={t.id} value={t.id}>{t.title} ({t.status})</option>
                  ))}
                </select>
              </div>

              {/* Winner 1: Champion */}
              <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-3">
                <div className="font-display font-bold text-xs text-amber-400 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-500" />
                  1st Place (Winner / Booyah)
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[9px] text-gray-500 uppercase">Player / Clan Name</label>
                    <input
                      type="text"
                      value={winner1Name}
                      onChange={(e) => setWinner1Name(e.target.value)}
                      className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5"
                      placeholder="e.g., Zain_FF"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-500 uppercase">Kills</label>
                    <input
                      type="number"
                      value={winner1Kills}
                      onChange={(e) => setWinner1Kills(Number(e.target.value))}
                      className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-500 uppercase">Points</label>
                    <input
                      type="number"
                      value={winner1Points}
                      onChange={(e) => setWinner1Points(Number(e.target.value))}
                      className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5"
                    />
                  </div>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-500 uppercase">Prize Awarded</label>
                  <input
                    type="text"
                    value={winner1Prize}
                    onChange={(e) => setWinner1Prize(e.target.value)}
                    className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5"
                    placeholder="e.g., 5,000 PKR"
                  />
                </div>
              </div>

              {/* Winner 2: Runner up */}
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-900 space-y-3">
                <div className="font-display font-bold text-xs text-gray-400 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-slate-400" />
                  2nd Place Standings
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[9px] text-gray-500 uppercase">Player / Clan Name</label>
                    <input
                      type="text"
                      value={winner2Name}
                      onChange={(e) => setWinner2Name(e.target.value)}
                      className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5"
                      placeholder="e.g., i8_Blade"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-500 uppercase">Kills</label>
                    <input
                      type="number"
                      value={winner2Kills}
                      onChange={(e) => setWinner2Kills(Number(e.target.value))}
                      className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-500 uppercase">Points</label>
                    <input
                      type="number"
                      value={winner2Points}
                      onChange={(e) => setWinner2Points(Number(e.target.value))}
                      className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] text-gray-500 uppercase">Prize Awarded</label>
                  <input
                    type="text"
                    value={winner2Prize}
                    onChange={(e) => setWinner2Prize(e.target.value)}
                    className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5"
                    placeholder="e.g., 3,000 PKR"
                  />
                </div>
              </div>

              {/* Winner 3 */}
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-900 space-y-3">
                <div className="font-display font-bold text-xs text-gray-400 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-700" />
                  3rd Place Standings
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[9px] text-gray-500 uppercase">Player / Clan Name</label>
                    <input
                      type="text"
                      value={winner3Name}
                      onChange={(e) => setWinner3Name(e.target.value)}
                      className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5"
                      placeholder="e.g., Portal_Mani"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-500 uppercase">Kills</label>
                    <input
                      type="number"
                      value={winner3Kills}
                      onChange={(e) => setWinner3Kills(Number(e.target.value))}
                      className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-500 uppercase">Points</label>
                    <input
                      type="number"
                      value={winner3Points}
                      onChange={(e) => setWinner3Points(Number(e.target.value))}
                      className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] text-gray-500 uppercase">Prize Awarded</label>
                  <input
                    type="text"
                    value={winner3Prize}
                    onChange={(e) => setWinner3Prize(e.target.value)}
                    className="w-full bg-black border border-zinc-800 rounded px-2 py-1.5"
                    placeholder="e.g., 2,000 PKR"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold uppercase rounded-lg text-xs"
              >
                Submit and close Match
              </button>

            </form>
          </div>
        )}

        {/* TAB 4: PLATFORM BROADCAST */}
        {activeSubTab === 'announce' && (
          <div className="max-w-xl mx-auto glass-card rounded-2xl p-6 border border-purple-500/10">
            <h3 className="font-display font-bold text-sm text-white uppercase mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-400" /> Send Live Notification Alert
            </h3>

            <form onSubmit={handleAnnounce} className="space-y-4 text-xs font-sans">
              
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Alert Title / Topic</label>
                <input
                  type="text"
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 rounded-lg px-3.5 py-3 text-xs text-white"
                  placeholder="e.g., 🔥 Daily Esports Points Updated!"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Notification Content</label>
                <textarea
                  value={annContent}
                  onChange={(e) => setAnnContent(e.target.value)}
                  className="w-full h-32 bg-zinc-950 border border-zinc-800 focus:border-purple-500 rounded-lg px-3.5 py-3 text-xs text-white resize-none"
                  placeholder="Type rules, updates or cash distribution information here..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-500 hover:to-purple-300 text-white font-display font-black text-xs uppercase tracking-widest rounded-lg transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)]"
              >
                Broadcast Announcement
              </button>

            </form>
          </div>
        )}

      </section>

      {/* RECEIPT IMAGE LIGHTBOX */}
      <AnimatePresence>
        {selectedReceipt && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedReceipt(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            ></motion.div>

            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative max-w-lg w-full bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-10"
            >
              <div className="p-4 bg-zinc-950 border-b border-zinc-900 flex justify-between items-center">
                <span className="font-display font-bold text-xs text-white">RECEIPT SCREENSHOT PREVIEW</span>
                <button onClick={() => setSelectedReceipt(null)} className="p-1 rounded bg-zinc-900 text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 flex justify-center bg-black">
                <img src={selectedReceipt} alt="Receipt proof" className="max-h-[60vh] object-contain rounded border border-zinc-800" />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
