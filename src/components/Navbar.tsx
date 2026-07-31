import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Trophy, Shield, PhoneCall, User, LayoutDashboard, Radio, Award } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: UserProfile | null;
  onLogout: () => void;
}

export default function Navbar({ activeTab, setActiveTab, user, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home', icon: Trophy },
    { id: 'tournaments', label: 'Tournaments', icon: Award },
    { id: 'live', label: 'Live Matches', icon: Radio },
    { id: 'results', label: 'Results', icon: Trophy },
    { id: 'leaderboard', label: 'Leaderboard', icon: Award },
    { id: 'contact', label: 'Support', icon: PhoneCall },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#09090b]/90 backdrop-blur-md border-b border-purple-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-amber-500 p-[1.5px] box-glow-purple">
              <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center">
                <span className="font-display font-extrabold text-lg text-glow-purple text-purple-400">H</span>
                <span className="font-display font-extrabold text-lg text-glow-gold text-amber-400">E</span>
              </div>
            </div>
            <div>
              <span className="block font-display font-black text-lg tracking-tight text-white leading-none">
                HASEEB <span className="text-purple-400 text-glow-purple">ESPORTS</span>
              </span>
              <span className="block font-sans font-semibold text-[10px] tracking-widest text-amber-400 text-glow-gold leading-none mt-1">
                PAKISTAN
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-display text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-purple-950/40 text-purple-400 border border-purple-500/30'
                      : 'text-gray-400 hover:text-white hover:bg-zinc-900/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-purple-400' : 'text-gray-500'}`} />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* User Section */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                {user.role === 'admin' && (
                  <button
                    onClick={() => setActiveTab('admin')}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-display text-xs font-bold uppercase tracking-wider border transition-all ${
                      activeTab === 'admin'
                        ? 'bg-amber-500 text-black border-amber-400'
                        : 'border-amber-500/30 text-amber-400 hover:bg-amber-500/10'
                    }`}
                  >
                    <Shield className="w-3.5 h-3.5" />
                    Admin Panel
                  </button>
                )}
                
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-display text-sm font-semibold transition-all ${
                    activeTab === 'profile'
                      ? 'bg-zinc-900 text-white border border-purple-500/40'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <User className="w-4 h-4 text-purple-400" />
                  <span className="max-w-[120px] truncate">{user.displayName || 'Account'}</span>
                </button>

                <button
                  onClick={onLogout}
                  className="text-xs text-red-400 hover:text-red-300 font-sans font-medium hover:underline ml-1"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setActiveTab('profile')}
                className="relative inline-flex items-center justify-center p-[1px] rounded-lg overflow-hidden font-display text-sm font-bold uppercase tracking-wider transition-all hover:scale-[1.02]"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-amber-500 rounded-lg"></span>
                <span className="relative px-5 py-2 bg-black hover:bg-zinc-900 rounded-[7px] text-white flex items-center gap-2 transition-all">
                  <User className="w-4 h-4 text-purple-400" />
                  Login / Sign Up
                </span>
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            {user?.role === 'admin' && (
              <button
                onClick={() => {
                  setActiveTab('admin');
                  setIsOpen(false);
                }}
                className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400"
                title="Admin Panel"
              >
                <Shield className="w-5 h-5" />
              </button>
            )}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-zinc-900 text-gray-400 hover:text-white hover:bg-zinc-800"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#0c0c0e] border-b border-purple-900/30 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-4 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg font-display text-base font-semibold ${
                      isActive
                        ? 'bg-purple-950/40 text-purple-400 border-l-4 border-purple-500'
                        : 'text-gray-300 hover:bg-zinc-900/50 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-4 mt-4 border-t border-zinc-800 px-4">
                {user ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-300 font-semibold">
                        <User className="w-4 h-4 text-purple-400" />
                        <span className="truncate max-w-[150px]">{user.displayName}</span>
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-purple-900/50 text-purple-300 rounded border border-purple-500/20">
                        {user.role}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setActiveTab('profile');
                          setIsOpen(false);
                        }}
                        className="flex-1 py-2 text-center rounded-lg font-display font-semibold text-sm bg-zinc-900 text-white border border-purple-500/30"
                      >
                        Profile
                      </button>
                      <button
                        onClick={() => {
                          onLogout();
                          setIsOpen(false);
                        }}
                        className="flex-1 py-2 text-center rounded-lg font-display font-semibold text-sm bg-red-950/30 text-red-400 border border-red-500/20"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setActiveTab('profile');
                      setIsOpen(false);
                    }}
                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-amber-500 text-white font-display font-bold uppercase tracking-wider rounded-lg text-center"
                  >
                    Login / Sign Up
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
