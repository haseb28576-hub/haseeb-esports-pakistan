import { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import { UserProfile, Tournament, Registration, MatchResult, LeaderboardEntry, Announcement } from './types';
import { 
  getUserProfile, 
  getTournaments, 
  getRegistrations, 
  getMatchResults, 
  getLeaderboard, 
  getAnnouncements,
  registerForTournament
} from './firebaseService';

// Modular Page Components
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import TournamentsView from './components/TournamentsView';
import LiveMatchesView from './components/LiveMatchesView';
import ResultsView from './components/ResultsView';
import LeaderboardView from './components/LeaderboardView';
import ProfileView from './components/ProfileView';
import AdminPanel from './components/AdminPanel';
import ContactView from './components/ContactView';

// Icons & Motion
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Shield, MessageCircle, Mail } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [user, setUser] = useState<UserProfile | null>(null);
  
  // Real Firestore Synchronized State
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [results, setResults] = useState<MatchResult[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  
  const [loading, setLoading] = useState(true);

  // Initialize Auth & Data Listeners
  useEffect(() => {
    // 1. Listen to Auth changes
    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const profile = await getUserProfile(firebaseUser.uid);
          if (profile) {
            setUser(profile);
          } else {
            // Temporary profile fallback if doc doesn't exist yet
            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email!,
              displayName: firebaseUser.displayName || 'Gamer',
              role: 'user'
            });
          }
        } catch (e) {
          console.error("Auth profile fetch error:", e);
        }
      } else {
        setUser(null);
      }
    });

    // 2. Fetch portal core datasets
    fetchPortalData();

    return () => {
      unsubscribeAuth();
    };
  }, []);

  const fetchPortalData = async () => {
    setLoading(true);
    try {
      const [tList, rList, resList, leadList, annList] = await Promise.all([
        getTournaments(),
        getRegistrations(),
        getMatchResults(),
        getLeaderboard(),
        getAnnouncements()
      ]);
      
      setTournaments(tList);
      setRegistrations(rList);
      setResults(resList);
      setLeaderboard(leadList);
      setAnnouncements(annList);
    } catch (e) {
      console.error("Core dataset fetching error: ", e);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterTournament = async (reg: Omit<Registration, "id" | "timestamp">) => {
    await registerForTournament(reg);
    // Refresh local dataset immediately after registration
    await fetchPortalData();
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setActiveTab('home');
    } catch (e) {
      console.error(e);
    }
  };

  // Render proper sub-page based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView onNavigate={setActiveTab} announcements={announcements} />;
      case 'tournaments':
        return (
          <TournamentsView 
            tournaments={tournaments} 
            user={user} 
            onRegister={handleRegisterTournament} 
            onNavigate={setActiveTab}
          />
        );
      case 'live':
        return (
          <LiveMatchesView 
            tournaments={tournaments} 
            registrations={registrations} 
            user={user} 
            onNavigate={setActiveTab}
          />
        );
      case 'results':
        return <ResultsView results={results} />;
      case 'leaderboard':
        return <LeaderboardView leaderboard={leaderboard} />;
      case 'profile':
        return <ProfileView user={user} setUser={setUser} onNavigate={setActiveTab} />;
      case 'admin':
        return <AdminPanel tournaments={tournaments} registrations={registrations} onRefreshData={fetchPortalData} />;
      case 'contact':
        return <ContactView />;
      default:
        return <HomeView onNavigate={setActiveTab} announcements={announcements} />;
    }
  };

  return (
    <div className="min-h-screen bg-black bg-gaming-grid flex flex-col justify-between text-gray-100">
      
      {/* Top Header Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={user} 
        onLogout={handleLogout} 
      />

      {/* Developer Disclaimer / Admin bypass indicator */}
      <div className="bg-gradient-to-r from-purple-900/40 via-purple-950/20 to-amber-500/10 border-b border-purple-500/10 text-center py-2 px-4 text-[10px] font-display font-semibold uppercase tracking-widest text-purple-200">
        🛡️ Haseeb Esports Pakistan Dev Preview. Use email / password login to test registrations and payments verification in real-time.
      </div>

      {/* Main Container Stage with fade effects */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
            <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="font-display font-bold text-xs text-purple-400 uppercase tracking-widest animate-pulse">
              LOADING HASEEB ESPORTS PORTAL...
            </p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {/* Footer Area */}
      <footer className="bg-[#050507] border-t border-purple-950/40 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Column 1: Brand details */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-purple-600 p-[1px] flex items-center justify-center font-display font-black text-white">
                HE
              </div>
              <div>
                <span className="block font-display font-bold text-base text-white">
                  HASEEB ESPORTS
                </span>
                <span className="block font-sans text-[9px] text-amber-400 font-bold tracking-widest">
                  PAKISTAN
                </span>
              </div>
            </div>
            
            <p className="font-sans text-xs text-gray-500 leading-relaxed max-w-xs">
              The premier platform for Free Fire and PUBG Mobile tournaments. Real matches, zero delay cash prize distributions via JazzCash/Easypaisa, and 24/7 dedicated support.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white">Matches & Standings</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 font-sans">
              <button onClick={() => setActiveTab('tournaments')} className="text-left hover:text-purple-400">FF Tournaments</button>
              <button onClick={() => setActiveTab('tournaments')} className="text-left hover:text-purple-400">PUBG Tournaments</button>
              <button onClick={() => setActiveTab('live')} className="text-left hover:text-purple-400">Live Custom Rooms</button>
              <button onClick={() => setActiveTab('results')} className="text-left hover:text-purple-400">Past Winners</button>
              <button onClick={() => setActiveTab('leaderboard')} className="text-left hover:text-purple-400">Leaderboard Rankings</button>
              <button onClick={() => setActiveTab('contact')} className="text-left hover:text-purple-400">FAQ desk</button>
            </div>
          </div>

          {/* Column 3: Contacts */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white">Get Support Now</h4>
            <p className="font-sans text-xs text-gray-500">
              For instant payment screenshot approvals or questions, connect on WhatsApp:
            </p>
            <div className="space-y-2 text-xs">
              <a href="https://wa.me/923481549420" target="_blank" referrerPolicy="no-referrer" className="flex items-center gap-2 text-purple-400 hover:underline font-semibold">
                <MessageCircle className="w-4 h-4 text-green-400 shrink-0" />
                <span>+92 348 1549420 (WhatsApp Support)</span>
              </a>
              <a href="mailto:haseeb3866466@gmail.com" className="flex items-center gap-2 text-gray-400 hover:underline">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <span>haseeb3866466@gmail.com</span>
              </a>
            </div>
          </div>

        </div>

        {/* Footer Credit Line */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-zinc-900/60 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-gray-600 font-sans">
          <span>&copy; {new Date().getFullYear()} Haseeb Esports Pakistan. All rights reserved.</span>
          <span>Crafted for gamers across Pakistan with elite security and fair play.</span>
        </div>
      </footer>

    </div>
  );
}
