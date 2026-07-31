import { Trophy, Award, Star, ListCollapse, Gamepad2, Skull, ShieldCheck } from 'lucide-react';
import { LeaderboardEntry } from '../types';

interface LeaderboardViewProps {
  leaderboard: LeaderboardEntry[];
}

export default function LeaderboardView({ leaderboard }: LeaderboardViewProps) {
  return (
    <div className="space-y-12 pb-16">
      
      {/* Title */}
      <section className="text-center space-y-4 max-w-3xl mx-auto px-4 pt-4">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-400">
          <Star className="w-3.5 h-3.5" />
          Season 1 Standings & Rankings
        </div>
        <h1 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white">
          THE <span className="text-purple-500 text-glow-purple">LEADERBOARD</span>
        </h1>
        <p className="font-sans text-gray-400 text-sm md:text-base leading-relaxed">
          The ultimate hall of fame. Climb the rankings by competing in daily matches and securing top positions and high kills.
        </p>
      </section>

      {/* Grid containing Leaderboard & Point System */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Leaderboard Table (Covers 2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card rounded-2xl overflow-hidden border border-purple-500/15">
            <div className="px-6 py-5 bg-zinc-950/80 border-b border-zinc-900 flex items-center justify-between">
              <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" /> Player & Clan Standings
              </h3>
              <span className="text-[10px] uppercase font-mono font-bold text-purple-400">PAKISTAN SEASON 1</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans">
                <thead>
                  <tr className="border-b border-zinc-900 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    <th className="py-3 px-6">Rank</th>
                    <th className="py-3 px-4">Player / Clan</th>
                    <th className="py-3 px-4 text-center">Played</th>
                    <th className="py-3 px-4 text-center">Wins</th>
                    <th className="py-3 px-4 text-center">Kills</th>
                    <th className="py-3 px-6 text-right">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((entry, idx) => {
                    const rank = idx + 1;
                    const isTop1 = rank === 1;
                    const isTop2 = rank === 2;
                    const isTop3 = rank === 3;

                    return (
                      <tr 
                        key={entry.id} 
                        className={`border-b border-zinc-900/40 hover:bg-zinc-900/10 transition-colors text-xs ${
                          isTop1 ? 'bg-amber-500/5' : ''
                        }`}
                      >
                        
                        {/* Rank Badge */}
                        <td className="py-4 px-6">
                          {isTop1 ? (
                            <span className="w-7 h-7 rounded-full bg-amber-500 text-black flex items-center justify-center font-display font-black text-xs shadow-[0_0_15px_rgba(234,179,8,0.4)]">
                              1
                            </span>
                          ) : isTop2 ? (
                            <span className="w-7 h-7 rounded-full bg-slate-300 text-black flex items-center justify-center font-display font-black text-xs">
                              2
                            </span>
                          ) : isTop3 ? (
                            <span className="w-7 h-7 rounded-full bg-amber-700 text-white flex items-center justify-center font-display font-black text-xs">
                              3
                            </span>
                          ) : (
                            <span className="w-7 h-7 rounded bg-zinc-900 text-gray-400 flex items-center justify-center font-mono text-xs">
                              {rank}
                            </span>
                          )}
                        </td>

                        {/* Player name & Clan details */}
                        <td className="py-4 px-4 font-medium">
                          <div>
                            <span className="font-display font-bold text-sm text-white block">
                              {entry.name}
                            </span>
                            <span className="text-[10px] text-gray-500 font-mono">
                              Clan: {entry.teamName}
                            </span>
                          </div>
                        </td>

                        {/* Matches Played */}
                        <td className="py-4 px-4 text-center font-mono text-gray-300 font-semibold">
                          {entry.matchesPlayed}
                        </td>

                        {/* Wins */}
                        <td className="py-4 px-4 text-center font-mono font-extrabold text-amber-400">
                          {entry.wins}
                        </td>

                        {/* Kills */}
                        <td className="py-4 px-4 text-center font-mono text-purple-400">
                          {entry.totalKills}
                        </td>

                        {/* Total Points */}
                        <td className="py-4 px-6 text-right font-display font-black text-sm text-glow-purple text-purple-400">
                          {entry.points} pts
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>
        </div>

        {/* Esports Points System Explanation (Covers 1 col) */}
        <div className="space-y-6">
          
          {/* Points System Box */}
          <div className="glass-card rounded-2xl p-6 border border-amber-500/20 space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-zinc-800">
              <Award className="w-5 h-5 text-amber-400" />
              <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider">
                OFFICIAL POINTS SYSTEM
              </h3>
            </div>

            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              Our point metrics adhere strictly to international mobile esports standards (Free Fire and PUBG Mobile tournaments). Win matches and claim kills to accumulate points!
            </p>

            <div className="space-y-3 pt-2">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider font-display">Placement Points</div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { pos: '1st Place (Winner)', pts: '12 Points' },
                  { pos: '2nd Place', pts: '9 Points' },
                  { pos: '3rd Place', pts: '8 Points' },
                  { pos: '4th Place', pts: '7 Points' },
                  { pos: '5th Place', pts: '6 Points' },
                  { pos: '6th - 10th Place', pts: '4 Points' },
                ].map((item, i) => (
                  <div key={i} className="p-2 rounded bg-zinc-950 border border-zinc-900/60 flex flex-col justify-between">
                    <span className="text-[10px] text-gray-400 font-medium">{item.pos}</span>
                    <span className="font-display font-bold text-purple-400 mt-1">{item.pts}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider font-display">Kill Multipliers</div>
              <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Skull className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-semibold text-white">Each Confirmed Kill</span>
                </div>
                <span className="font-display font-extrabold text-sm text-amber-400 text-glow-gold">+1 Point</span>
              </div>
            </div>

          </div>

          {/* Leaderboard Security Assurance */}
          <div className="glass-card rounded-2xl p-5 border border-purple-900/30 flex gap-3">
            <ShieldCheck className="w-6 h-6 text-purple-400 shrink-0" />
            <div>
              <h4 className="font-display font-bold text-xs text-white uppercase">Verified Stats</h4>
              <p className="font-sans text-[11px] text-gray-400 leading-relaxed mt-1">
                Leaderboard rankings are compiled automatically after our admin panel approves final lobby match standings screenshots. Team profiles or hackers found manipulating results are deleted immediately.
              </p>
            </div>
          </div>

        </div>

      </section>

    </div>
  );
}
