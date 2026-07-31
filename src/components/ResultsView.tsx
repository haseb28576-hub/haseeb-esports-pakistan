import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Award, Calendar, ChevronDown, ChevronUp, Gamepad2 } from 'lucide-react';
import { MatchResult } from '../types';

interface ResultsViewProps {
  results: MatchResult[];
}

export default function ResultsView({ results }: ResultsViewProps) {
  const [selectedGame, setSelectedGame] = useState<'All' | 'Free Fire' | 'PUBG Mobile'>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredResults = results.filter(r => selectedGame === 'All' || r.game === selectedGame);

  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* Header */}
      <section className="text-center space-y-4 max-w-3xl mx-auto px-4 pt-4">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-400">
          <Trophy className="w-3.5 h-3.5" />
          Published Match Results & Prize Distros
        </div>
        <h1 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white">
          CHAMPIONSHIP <span className="text-purple-500 text-glow-purple">RESULTS</span>
        </h1>
        <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed">
          See who dominated the map! View rankings, total kills, scoreboards, and prize distributions for past matches.
        </p>
      </section>

      {/* Filters */}
      <section className="max-w-xl mx-auto px-4">
        <div className="grid grid-cols-3 gap-1 bg-zinc-950 p-1 rounded-xl border border-zinc-900">
          {['All', 'Free Fire', 'PUBG Mobile'].map((game) => (
            <button
              key={game}
              onClick={() => setSelectedGame(game as any)}
              className={`px-4 py-2.5 rounded-lg text-xs font-display font-bold transition-all ${
                selectedGame === game
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {game}
            </button>
          ))}
        </div>
      </section>

      {/* Results List */}
      <section className="max-w-4xl mx-auto px-4">
        {filteredResults.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center space-y-4">
            <Trophy className="w-12 h-12 text-gray-500 mx-auto" />
            <h3 className="font-display font-bold text-xl text-white uppercase">No Results Found</h3>
            <p className="font-sans text-sm text-gray-400">
              There are no match results published for this category at the moment. Keep checking!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredResults.map((r) => {
              const isExpanded = expandedId === r.id;
              const champion = r.winners.find(w => w.rank === 1);
              
              return (
                <div 
                  key={r.id} 
                  className={`glass-card rounded-2xl overflow-hidden border transition-all ${
                    isExpanded ? 'border-purple-500/40' : 'border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  
                  {/* Summary Bar */}
                  <div 
                    onClick={() => toggleExpand(r.id)}
                    className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 cursor-pointer hover:bg-zinc-950/20"
                  >
                    
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 rounded-xl bg-purple-600/10 border border-purple-500/20 flex items-center justify-center shrink-0">
                        <Trophy className="w-6 h-6 text-amber-400 text-glow-gold" />
                      </div>
                      <div>
                        <span className="inline-block px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[9px] font-bold text-gray-400 uppercase tracking-wider">
                          {r.game}
                        </span>
                        <h3 className="font-display font-bold text-base text-white mt-1">
                          {r.tournamentTitle}
                        </h3>
                        <p className="font-sans text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" /> Date Played: {new Date(r.dateTime).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full md:w-auto gap-6 border-t md:border-t-0 border-zinc-800 pt-4 md:pt-0">
                      
                      {champion && (
                        <div className="text-left md:text-right">
                          <span className="block text-[9px] font-mono text-gray-500 uppercase">🏆 Winner</span>
                          <span className="font-display font-extrabold text-sm text-amber-400 text-glow-gold">
                            {champion.teamName}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 font-bold uppercase hidden md:inline">
                          {isExpanded ? 'Collapse' : 'Show Standings'}
                        </span>
                        {isExpanded ? <ChevronUp className="w-5 h-5 text-purple-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                      </div>

                    </div>

                  </div>

                  {/* Expansion Area with Standings Table */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="border-t border-zinc-900 bg-zinc-950/60 overflow-hidden"
                      >
                        <div className="p-6">
                          <div className="overflow-x-auto">
                            <table className="w-full text-left font-sans border-collapse">
                              <thead>
                                <tr className="border-b border-zinc-900 text-xs font-bold text-gray-500 uppercase tracking-wider">
                                  <th className="py-3 px-4">Rank</th>
                                  <th className="py-3 px-4">Team / Player</th>
                                  <th className="py-3 px-4 text-center">Total Kills</th>
                                  <th className="py-3 px-4 text-center">Score Points</th>
                                  <th className="py-3 px-4 text-right">Prize Claim</th>
                                </tr>
                              </thead>
                              <tbody>
                                {r.winners.map((win) => {
                                  const isTop1 = win.rank === 1;
                                  const isTop2 = win.rank === 2;
                                  const isTop3 = win.rank === 3;
                                  
                                  return (
                                    <tr 
                                      key={win.rank} 
                                      className={`border-b border-zinc-900/50 hover:bg-zinc-900/10 text-xs ${
                                        isTop1 ? 'bg-amber-500/5' : ''
                                      }`}
                                    >
                                      
                                      {/* Rank */}
                                      <td className="py-4 px-4">
                                        <div className="flex items-center gap-2">
                                          {isTop1 ? (
                                            <span className="w-6 h-6 rounded-full bg-amber-500 text-black flex items-center justify-center font-display font-black text-xs shadow-lg">
                                              1
                                            </span>
                                          ) : isTop2 ? (
                                            <span className="w-6 h-6 rounded-full bg-slate-300 text-black flex items-center justify-center font-display font-black text-xs">
                                              2
                                            </span>
                                          ) : isTop3 ? (
                                            <span className="w-6 h-6 rounded-full bg-amber-700 text-white flex items-center justify-center font-display font-black text-xs">
                                              3
                                            </span>
                                          ) : (
                                            <span className="w-6 h-6 rounded bg-zinc-900 text-gray-400 flex items-center justify-center font-mono text-xs">
                                              {win.rank}
                                            </span>
                                          )}
                                        </div>
                                      </td>

                                      {/* Team & Player list */}
                                      <td className="py-4 px-4 font-medium">
                                        <div className="space-y-1">
                                          <div className={`font-display text-sm font-bold ${isTop1 ? 'text-amber-400' : 'text-white'}`}>
                                            {win.teamName}
                                          </div>
                                          <div className="text-[10px] text-gray-500 font-mono truncate max-w-[280px]">
                                            {win.playerNames}
                                          </div>
                                        </div>
                                      </td>

                                      {/* Kills */}
                                      <td className="py-4 px-4 text-center font-mono font-bold text-gray-300">
                                        {win.kills} Kills
                                      </td>

                                      {/* Points */}
                                      <td className="py-4 px-4 text-center font-mono font-bold text-purple-400 text-glow-purple">
                                        {win.points} pts
                                      </td>

                                      {/* Prize */}
                                      <td className="py-4 px-4 text-right font-display font-extrabold text-sm text-green-400">
                                        {win.prize}
                                      </td>

                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>

                          {/* Fast claim indicator */}
                          <div className="mt-4 p-3 rounded-xl bg-purple-950/20 border border-purple-500/20 text-[11px] text-purple-300 font-sans flex items-center gap-2">
                            <Award className="w-4 h-4 text-amber-400 shrink-0" />
                            <span>Prizes for this match have been fully transferred to the winners via JazzCash / Easypaisa. Enjoy fair competition with Haseeb Esports Pakistan!</span>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })}
          </div>
        )}
      </section>

    </div>
  );
}
