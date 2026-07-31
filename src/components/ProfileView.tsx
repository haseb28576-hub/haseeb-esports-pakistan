import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile 
} from 'firebase/auth';
import { auth } from '../firebase';
import { 
  UserProfile, 
  Registration, 
  Tournament 
} from '../types';
import { 
  getUserProfile, 
  saveUserProfile, 
  getRegistrations, 
  getTournaments 
} from '../firebaseService';
import { 
  User, 
  Mail, 
  Lock, 
  Key, 
  Phone, 
  Gamepad2, 
  Users, 
  History, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  LogOut, 
  UserCheck, 
  AlertTriangle,
  Info
} from 'lucide-react';

interface ProfileViewProps {
  user: UserProfile | null;
  setUser: (profile: UserProfile | null) => void;
  onNavigate: (tab: string) => void;
}

export default function ProfileView({ user, setUser, onNavigate }: ProfileViewProps) {
  // Mode selection: 'login' | 'signup'
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  // Login inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');

  // Profile update inputs
  const [phone, setPhone] = useState('');
  const [gameUid, setGameUid] = useState('');
  const [teamName, setTeamName] = useState('');

  // Histories
  const [myRegistrations, setMyRegistrations] = useState<Registration[]>([]);
  const [tournaments, setTournaments] = useState<Tournament[]>([]);

  // State flags
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName || '');
      setPhone(user.phone || '');
      setGameUid(user.gameUid || '');
      setTeamName(user.teamName || '');
      fetchUserHistory();
    }
  }, [user]);

  const fetchUserHistory = async () => {
    if (!user) return;
    try {
      const regs = await getRegistrations(user.uid);
      setMyRegistrations(regs);
      const tourneys = await getTournaments();
      setTournaments(tourneys);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsLoading(true);

    try {
      if (authMode === 'signup') {
        if (!displayName.trim() || !email.trim() || !password.trim()) {
          setErrorMsg("Please fill in all registration fields!");
          setIsLoading(false);
          return;
        }

        // 1. Create firebase auth user
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(credential.user, { displayName });

        // 2. Create user profile doc
        const profile: UserProfile = {
          uid: credential.user.uid,
          email: credential.user.email!,
          displayName,
          role: 'user'
        };

        await saveUserProfile(profile);
        setUser(profile);
        setSuccessMsg("Account created successfully!");
      } else {
        if (!email.trim() || !password.trim()) {
          setErrorMsg("Please enter email and password!");
          setIsLoading(false);
          return;
        }

        // 1. Login firebase auth user
        const credential = await signInWithEmailAndPassword(auth, email, password);
        
        // 2. Fetch profile from firestore
        let profile = await getUserProfile(credential.user.uid);
        if (!profile) {
          // fallback / generate profile if it does not exist
          profile = {
            uid: credential.user.uid,
            email: credential.user.email!,
            displayName: credential.user.displayName || 'Gamer',
            role: 'user'
          };
          await saveUserProfile(profile);
        }
        setUser(profile);
        setSuccessMsg("Logged in successfully!");
      }
    } catch (e: any) {
      console.error(e);
      let parsedError = "Authentication failed. Check your credentials.";
      if (e.code === 'auth/email-already-in-use') {
        parsedError = "This email is already in use by another gamer!";
      } else if (e.code === 'auth/wrong-password') {
        parsedError = "Incorrect password! Please try again.";
      } else if (e.code === 'auth/user-not-found') {
        parsedError = "Account not found with this email.";
      }
      setErrorMsg(parsedError);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setErrorMsg('');
    setSuccessMsg('');
    setIsLoading(true);

    try {
      const updatedProfile: UserProfile = {
        ...user,
        displayName,
        phone,
        gameUid,
        teamName
      };

      await saveUserProfile(updatedProfile);
      setUser(updatedProfile);
      setSuccessMsg("Gamer profile updated successfully!");
    } catch (e) {
      console.error(e);
      setErrorMsg("Failed to update profile. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
      setUser(null);
      setSuccessMsg("Logged out successfully.");
      setEmail('');
      setPassword('');
      setDisplayName('');
      setPhone('');
      setGameUid('');
      setTeamName('');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* Title */}
      <section className="text-center space-y-4 max-w-3xl mx-auto px-4 pt-4">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold text-purple-400">
          <User className="w-3.5 h-3.5" />
          User Dashboard & Match registrations
        </div>
        <h1 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white">
          MY <span className="text-amber-400 text-glow-gold">PROFILE</span>
        </h1>
        <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed">
          Manage your personal esports profile, update your in-game player ID (UID), team name, and review your payment verification and ticket history.
        </p>
      </section>

      {/* Main Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {!user ? (
          // LOGIN & SIGN UP FORMS
          <div className="max-w-md mx-auto">
            <div className="glass-card rounded-2xl overflow-hidden border border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.1)]">
              
              {/* Tabs */}
              <div className="grid grid-cols-2 border-b border-zinc-900">
                <button
                  onClick={() => { setAuthMode('login'); setErrorMsg(''); }}
                  className={`py-4 font-display font-bold text-sm uppercase transition-all ${
                    authMode === 'login'
                      ? 'bg-purple-950/20 border-b-2 border-purple-500 text-purple-400'
                      : 'text-gray-500 hover:text-white hover:bg-zinc-950/20'
                  }`}
                >
                  Log In
                </button>
                <button
                  onClick={() => { setAuthMode('signup'); setErrorMsg(''); }}
                  className={`py-4 font-display font-bold text-sm uppercase transition-all ${
                    authMode === 'signup'
                      ? 'bg-purple-950/20 border-b-2 border-purple-500 text-purple-400'
                      : 'text-gray-500 hover:text-white hover:bg-zinc-950/20'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Form Body */}
              <form onSubmit={handleAuthSubmit} className="p-8 space-y-5">
                
                {/* Visual info label */}
                <div className="flex items-center gap-3 p-3 bg-purple-950/20 rounded-xl border border-purple-500/20 text-xs text-purple-300 font-sans">
                  <Info className="w-4.5 h-4.5 shrink-0" />
                  <span>
                    Use your real email to log in and register so you receive Room credentials instantly.
                  </span>
                </div>

                {errorMsg && (
                  <div className="p-3.5 bg-red-950/30 border border-red-500/30 rounded-xl flex items-center gap-2.5 text-xs text-red-400 font-sans">
                    <AlertTriangle className="w-4.5 h-4.5 text-red-500 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {successMsg && (
                  <div className="p-3.5 bg-green-950/30 border border-green-500/30 rounded-xl flex items-center gap-2.5 text-xs text-green-400 font-sans">
                    <UserCheck className="w-4.5 h-4.5 text-green-500 shrink-0" />
                    <span>{successMsg}</span>
                  </div>
                )}

                {/* Name field (Sign Up mode only) */}
                {authMode === 'signup' && (
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1">
                      <User className="w-3.5 h-3.5" /> Full Name
                    </label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl px-4 py-3 text-sm text-white font-sans outline-none"
                      placeholder="e.g., Zain Malik"
                      required
                    />
                  </div>
                )}

                {/* Email field */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5" /> Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl px-4 py-3 text-sm text-white font-sans outline-none"
                    placeholder="e.g., gamer123@gmail.com"
                    required
                  />
                </div>

                {/* Password field */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" /> Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-xl px-4 py-3 text-sm text-white font-sans outline-none"
                    placeholder="••••••••"
                    required
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-500 hover:to-purple-300 font-display font-black text-xs uppercase tracking-widest text-white transition-all shadow-[0_0_20px_rgba(168,85,247,0.35)] disabled:opacity-50 hover:scale-[1.01]"
                >
                  {isLoading ? 'Processing...' : authMode === 'login' ? 'Sign In Gamer' : 'Create Gamer Account'}
                </button>

              </form>

            </div>
          </div>
        ) : (
          
          // PROFILE LOGGED IN VIEW & REGISTRATION HISTORY
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* 1. Account Details Column */}
            <div className="space-y-6">
              <div className="glass-card rounded-2xl p-6 border border-purple-500/15 space-y-6">
                
                {/* Profile Header */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-purple-600/10 border border-purple-500/30 flex items-center justify-center font-display font-black text-2xl text-purple-400 text-glow-purple">
                    {user.displayName?.charAt(0).toUpperCase() || 'G'}
                  </div>
                  <div className="truncate max-w-[180px]">
                    <h3 className="font-display font-bold text-lg text-white truncate">{user.displayName}</h3>
                    <p className="font-sans text-xs text-gray-500 truncate">{user.email}</p>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[9px] font-bold text-amber-400 uppercase tracking-widest">
                      Role: {user.role}
                    </span>
                  </div>
                </div>

                {/* Update info Form */}
                <form onSubmit={handleUpdateProfile} className="space-y-4 pt-4 border-t border-zinc-900">
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wider font-display">Gamer Credentials</div>

                  {errorMsg && (
                    <div className="p-3 bg-red-950/30 border border-red-500/30 rounded-xl text-xs text-red-400">
                      {errorMsg}
                    </div>
                  )}

                  {successMsg && (
                    <div className="p-3 bg-green-950/30 border border-green-500/30 rounded-xl text-xs text-green-400">
                      {successMsg}
                    </div>
                  )}

                  {/* Display name */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Display Name</label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-lg px-3.5 py-2 text-xs text-white font-sans outline-none"
                      required
                    />
                  </div>

                  {/* WhatsApp */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1">
                      <Phone className="w-3 h-3" /> WhatsApp / Phone
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-lg px-3.5 py-2 text-xs text-white font-sans outline-none"
                      placeholder="e.g., 03481549420"
                    />
                  </div>

                  {/* Game Player UID */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1">
                      <Gamepad2 className="w-3 h-3" /> Game Player UID (PUBG/FF)
                    </label>
                    <input
                      type="text"
                      value={gameUid}
                      onChange={(e) => setGameUid(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-lg px-3.5 py-2 text-xs text-white font-mono outline-none"
                      placeholder="e.g., 2847194812"
                    />
                  </div>

                  {/* Team/Clan Name */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1">
                      <Users className="w-3 h-3" /> Default Team / Clan Name
                    </label>
                    <input
                      type="text"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 rounded-lg px-3.5 py-2 text-xs text-white font-sans outline-none"
                      placeholder="e.g., Malik Clan"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-display text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    {isLoading ? 'Saving...' : 'Update Gamer Profile'}
                  </button>
                </form>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="w-full py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-900 text-red-400 hover:text-red-300 font-display text-xs font-bold uppercase tracking-wider border border-zinc-900 transition-all flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" /> Sign Out of Platform
                </button>

              </div>
            </div>

            {/* 2. Tournament Registrations History Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-card rounded-2xl p-6 border border-purple-500/15">
                
                <div className="flex items-center gap-2 pb-4 border-b border-zinc-900 mb-6">
                  <History className="w-5 h-5 text-amber-400" />
                  <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider">
                    Tournament Ticket History
                  </h3>
                </div>

                {myRegistrations.length === 0 ? (
                  <div className="py-12 text-center text-gray-500 space-y-4">
                    <Gamepad2 className="w-12 h-12 text-zinc-800 mx-auto" />
                    <p className="font-sans text-xs max-w-sm mx-auto">
                      You haven't registered for any tournaments yet. Check out the active matches tab, register your name, and make your play!
                    </p>
                    <button
                      onClick={() => onNavigate('tournaments')}
                      className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white font-display text-xs font-bold uppercase rounded-lg"
                    >
                      Browse matches
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {myRegistrations.map((reg) => {
                      const t = tournaments.find(tour => tour.id === reg.tournamentId);
                      const isVerified = reg.status === 'verified';
                      const isRejected = reg.status === 'rejected';
                      const isPending = reg.status === 'pending';

                      return (
                        <div key={reg.id} className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                          
                          <div className="space-y-1.5">
                            <span className="inline-block px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[9px] font-mono font-bold text-purple-400 uppercase tracking-widest">
                              ID: {reg.id}
                            </span>
                            <h4 className="font-display font-bold text-sm text-white">
                              {reg.tournamentTitle}
                            </h4>
                            <div className="flex flex-wrap gap-4 text-[11px] font-sans text-gray-500">
                              <span>UID: <strong className="font-mono text-zinc-300">{reg.gameUid}</strong></span>
                              {reg.teamName && <span>Team: <strong className="text-zinc-300">{reg.teamName}</strong></span>}
                              <span>Trx ID: <strong className="font-mono text-zinc-300">{reg.trxId}</strong></span>
                            </div>
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 border-t sm:border-t-0 border-zinc-900 pt-3 sm:pt-0 shrink-0">
                            
                            {/* Status Pill */}
                            {isVerified ? (
                              <span className="flex items-center gap-1 px-2.5 py-1 rounded bg-green-950/30 border border-green-500/20 text-[10px] font-bold text-green-400 uppercase tracking-wider">
                                <CheckCircle2 className="w-3 h-3 text-green-400" /> Verified
                              </span>
                            ) : isPending ? (
                              <span className="flex items-center gap-1 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-[10px] font-bold text-amber-400 uppercase tracking-wider animate-pulse">
                                <Clock className="w-3 h-3 text-amber-400" /> Pending Approval
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 px-2.5 py-1 rounded bg-red-950/30 border border-red-500/20 text-[10px] font-bold text-red-400 uppercase tracking-wider">
                                <XCircle className="w-3 h-3 text-red-500" /> Rejected
                              </span>
                            )}

                            {/* View credentials shortcut for verified players */}
                            {isVerified && (
                              <button
                                onClick={() => onNavigate('live')}
                                className="text-[10px] text-purple-400 hover:underline font-bold mt-1 font-display uppercase tracking-wider"
                              >
                                View Room ID & Password
                              </button>
                            )}

                          </div>

                        </div>
                      );
                    })}
                  </div>
                )}

              </div>
            </div>

          </div>
        )}

      </section>

    </div>
  );
}
