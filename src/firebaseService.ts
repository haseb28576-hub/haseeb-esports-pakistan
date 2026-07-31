import { 
  collection, 
  getDocs, 
  doc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  query, 
  where, 
  getDoc,
  serverTimestamp
} from 'firebase/firestore';
import { db, auth } from './firebase';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null, shouldThrow = true) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
      tenantId: auth.currentUser?.tenantId || null,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  if (shouldThrow) {
    console.error('Firestore Error: ', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
  } else {
    console.warn('Firestore Non-blocking Warning: ', JSON.stringify(errInfo));
  }
}

import { Tournament, Registration, MatchResult, LeaderboardEntry, UserProfile, Announcement } from './types';

// Fallback Mock Data for Seeding and Offline Mode
const DEFAULT_TOURNAMENTS: Tournament[] = [
  {
    id: "ff_squad_mega",
    title: "Free Fire Pakistan Championship - Squad",
    game: "Free Fire",
    mode: "Squad",
    dateTime: "2026-06-28T18:00",
    entryFee: 150,
    prizePool: 15000,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600",
    status: "upcoming",
    maxPlayers: 48,
    registeredPlayersCount: 32,
    slotsLeft: 16,
    map: "Bermuda",
    rules: [
      "No hacks or third-party tools allowed. Instant ban and no refund.",
      "Teaming up with other squads will result in disqualification.",
      "Players must use their registered in-game UIDs.",
      "Screenshot of payment must be clear and valid.",
      "Room details will be shared 15 minutes before the match start time."
    ]
  },
  {
    id: "pubg_solo_rush",
    title: "PUBG Mobile Solo Survival Rush",
    game: "PUBG Mobile",
    mode: "Solo",
    dateTime: "2026-06-27T20:00",
    entryFee: 50,
    prizePool: 5000,
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600",
    status: "upcoming",
    maxPlayers: 100,
    registeredPlayersCount: 74,
    slotsLeft: 26,
    map: "Erangel",
    rules: [
      "Hacks or emulators are strictly prohibited.",
      "Team-ups in solo matches will be permanently banned.",
      "Ensure you join the room in your assigned slot.",
      "Be ready in-game 10 minutes before the starting time."
    ]
  },
  {
    id: "ff_duo_clash",
    title: "Free Fire Duo Desert Clash",
    game: "Free Fire",
    mode: "Duo",
    dateTime: "2026-06-28T15:00",
    entryFee: 80,
    prizePool: 6000,
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=600",
    status: "upcoming",
    maxPlayers: 50,
    registeredPlayersCount: 48,
    slotsLeft: 2,
    map: "Purgatory",
    rules: [
      "Only Mobile players are allowed. iPad/PC emulators banned.",
      "Both partners must register with valid UIDs.",
      "Respect administrative decisions."
    ]
  },
  {
    id: "pubg_squad_beast",
    title: "PUBG Pakistan Conquerors League",
    game: "PUBG Mobile",
    mode: "Squad",
    dateTime: "2026-06-26T22:30", // Tonight / Ongoing soon
    entryFee: 200,
    prizePool: 25000,
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=600",
    status: "ongoing",
    roomId: "7483921",
    roomPassword: "haseeb_conquer",
    maxPlayers: 25,
    registeredPlayersCount: 24,
    slotsLeft: 1,
    map: "Miramar",
    rules: [
      "Stream sniping or spectating hacks will result in ban.",
      "Matches will start precisely at the scheduled time.",
      "Submit final screenshot of the result to claim prizes."
    ]
  },
  {
    id: "ff_solo_king",
    title: "Free Fire Solo Ultimate King",
    game: "Free Fire",
    mode: "Solo",
    dateTime: "2026-06-25T17:00",
    entryFee: 40,
    prizePool: 4000,
    image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&q=80&w=600",
    status: "completed",
    maxPlayers: 50,
    registeredPlayersCount: 50,
    slotsLeft: 0,
    map: "Kalahari",
    rules: ["Fair play is mandatory.", "Prizes distributed within 2 hours of completion."]
  }
];

const DEFAULT_RESULTS: MatchResult[] = [
  {
    id: "res_ff_solo_king",
    tournamentId: "ff_solo_king",
    tournamentTitle: "Free Fire Solo Ultimate King",
    game: "Free Fire",
    dateTime: "2026-06-25",
    winners: [
      { rank: 1, teamName: "Solo King", playerNames: "Zain_FF", kills: 9, points: 24, prize: "2,000 PKR" },
      { rank: 2, teamName: "Shadow", playerNames: "Asif_Killer", kills: 6, points: 18, prize: "1,200 PKR" },
      { rank: 3, teamName: "Hunter Duo", playerNames: "Malik_Op", kills: 4, points: 14, prize: "800 PKR" }
    ]
  },
  {
    id: "res_pubg_clash_old",
    tournamentId: "pubg_clash_old",
    tournamentTitle: "PUBG Mobile Friday Madness",
    game: "PUBG Mobile",
    dateTime: "2026-06-19",
    winners: [
      { rank: 1, teamName: "Team Portal Esports", playerNames: "Portal_Uzair, Portal_Hadi, Portal_Rex, Portal_Mani", kills: 18, points: 33, prize: "10,000 PKR" },
      { rank: 2, teamName: "I8 Esports", playerNames: "i8_Blade, i8_Crypto, i8_Jerry, i8_Loki", kills: 12, points: 22, prize: "6,000 PKR" },
      { rank: 3, teamName: "R3gret Esports", playerNames: "R3gret_Zix, R3gret_Solo, R3gret_Apex, R3gret_Nomad", kills: 8, points: 16, prize: "4,000 PKR" }
    ]
  }
];

const DEFAULT_LEADERBOARD: LeaderboardEntry[] = [
  { id: "lead_1", name: "Zain_FF", teamName: "Zain Esports", matchesPlayed: 14, wins: 6, totalKills: 78, points: 340 },
  { id: "lead_2", name: "Portal_Uzair", teamName: "Portal Esports", matchesPlayed: 12, wins: 5, totalKills: 65, points: 295 },
  { id: "lead_3", name: "i8_Blade", teamName: "I8 Esports", matchesPlayed: 15, wins: 4, totalKills: 72, points: 280 },
  { id: "lead_4", name: "Asif_Killer", teamName: "Shadow Hunters", matchesPlayed: 10, wins: 3, totalKills: 48, points: 195 },
  { id: "lead_5", name: "Malik_Op", teamName: "Malik Clan", matchesPlayed: 11, wins: 2, totalKills: 45, points: 170 },
  { id: "lead_6", name: "R3gret_Zix", teamName: "R3gret Esports", matchesPlayed: 8, wins: 2, totalKills: 39, points: 150 },
  { id: "lead_7", name: "Haseeb_Op", teamName: "Haseeb Gaming", matchesPlayed: 9, wins: 2, totalKills: 36, points: 145 }
];

const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann_1",
    title: "🔥 Free Fire Championship Registration Live!",
    content: "The biggest Free Fire tournament of this month is now live for registration. High rewards and fast transactions are guaranteed via JazzCash and Easypaisa. Register your squad now before slots fill up!",
    dateTime: "2026-06-25T14:30"
  },
  {
    id: "ann_2",
    title: "⚡ Anti-Cheat Notice",
    content: "Haseeb Esports Pakistan maintains a strict fair-play environment. Anyone caught using script hacks, emulators (where not allowed), or teaming up in Solo matches will be permanently banned from the platform, and entry fee will not be refunded.",
    dateTime: "2026-06-24T10:00"
  },
  {
    id: "ann_3",
    title: "💸 Fast Prize Distribution",
    content: "All winning prize pools are transferred directly via Easypaisa or JazzCash within 2 hours of the final results publish time. Make sure your profile has correct mobile numbers.",
    dateTime: "2026-06-23T11:15"
  }
];

// Seed Firestore Database with default values if they are empty
export async function seedDatabaseIfEmpty() {
  try {
    const tCol = collection(db, "tournaments");
    const tSnap = await getDocs(tCol);
    if (tSnap.empty) {
      console.log("Seeding tournaments...");
      for (const t of DEFAULT_TOURNAMENTS) {
        await setDoc(doc(db, "tournaments", t.id), t);
      }
    }

    const rCol = collection(db, "matchResults");
    const rSnap = await getDocs(rCol);
    if (rSnap.empty) {
      console.log("Seeding match results...");
      for (const r of DEFAULT_RESULTS) {
        await setDoc(doc(db, "matchResults", r.id), r);
      }
    }

    const lCol = collection(db, "leaderboard");
    const lSnap = await getDocs(lCol);
    if (lSnap.empty) {
      console.log("Seeding leaderboard...");
      for (const l of DEFAULT_LEADERBOARD) {
        await setDoc(doc(db, "leaderboard", l.id), l);
      }
    }

    const aCol = collection(db, "announcements");
    const aSnap = await getDocs(aCol);
    if (aSnap.empty) {
      console.log("Seeding announcements...");
      for (const a of DEFAULT_ANNOUNCEMENTS) {
        await setDoc(doc(db, "announcements", a.id), a);
      }
    }
    console.log("Database seeded successfully or already contains data.");
  } catch (error: any) {
    console.log("Database seeding deferred (fallback default data active):", error?.message || error);
  }
}

// Ensure database is seeded on load
seedDatabaseIfEmpty();

// LocalStorage helpers as resilient fallback
const getLocal = <T>(key: string, fallback: T): T => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

const setLocal = <T>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error("Local storage error:", e);
  }
};

// Tournament functions
export async function getTournaments(): Promise<Tournament[]> {
  try {
    const tCol = collection(db, "tournaments");
    const snap = await getDocs(tCol);
    if (snap.empty) {
      return DEFAULT_TOURNAMENTS;
    }
    const list: Tournament[] = [];
    snap.forEach((doc) => {
      list.push({ id: doc.id, ...doc.data() } as Tournament);
    });
    // Sort upcoming first, then ongoing, then completed
    const order = { ongoing: 0, upcoming: 1, completed: 2 };
    list.sort((a, b) => order[a.status] - order[b.status] || new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());
    return list;
  } catch (e) {
    console.warn("Firestore fail, reading local/default tournaments", e);
    return getLocal("haseeb_tournaments", DEFAULT_TOURNAMENTS);
  }
}

export async function addOrUpdateTournament(tournament: Tournament): Promise<void> {
  try {
    await setDoc(doc(db, "tournaments", tournament.id), tournament);
  } catch (e) {
    console.warn("Firestore fail, saving to local tournaments", e);
    const local = getLocal<Tournament[]>("haseeb_tournaments", DEFAULT_TOURNAMENTS);
    const index = local.findIndex(t => t.id === tournament.id);
    if (index >= 0) {
      local[index] = tournament;
    } else {
      local.push(tournament);
    }
    setLocal("haseeb_tournaments", local);
  }
}

// User Profile functions
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  try {
    const uDoc = await getDoc(doc(db, "users", uid));
    if (uDoc.exists()) {
      return uDoc.data() as UserProfile;
    }
    return null;
  } catch (e) {
    console.warn("Firestore user profile fetch fail, reading local", e);
    const localProfiles = getLocal<Record<string, UserProfile>>("haseeb_user_profiles", {});
    return localProfiles[uid] || null;
  }
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  try {
    await setDoc(doc(db, "users", profile.uid), profile);
  } catch (e) {
    console.warn("Firestore user profile save fail, saving local", e);
    const localProfiles = getLocal<Record<string, UserProfile>>("haseeb_user_profiles", {});
    localProfiles[profile.uid] = profile;
    setLocal("haseeb_user_profiles", localProfiles);
  }
}

// Registration functions
export async function getRegistrations(userId?: string): Promise<Registration[]> {
  try {
    const rCol = collection(db, "registrations");
    let snap;
    if (userId) {
      const q = query(rCol, where("userId", "==", userId));
      snap = await getDocs(q);
    } else {
      snap = await getDocs(rCol);
    }
    
    const list: Registration[] = [];
    snap.forEach((doc) => {
      list.push({ id: doc.id, ...doc.data() } as Registration);
    });
    return list;
  } catch (e) {
    console.warn("Firestore registrations fetch fail, reading local", e);
    const allLocal = getLocal<Registration[]>("haseeb_registrations", []);
    if (userId) {
      return allLocal.filter(r => r.userId === userId);
    }
    return allLocal;
  }
}

export async function registerForTournament(reg: Omit<Registration, "id" | "timestamp">): Promise<void> {
  const id = "reg_" + Math.random().toString(36).substring(2, 11);
  const fullReg: Registration = {
    ...reg,
    id,
    timestamp: new Date().toISOString()
  };

  try {
    await setDoc(doc(db, "registrations", id), fullReg);
    
    // Increment registered count
    const tRef = doc(db, "tournaments", reg.tournamentId);
    const tSnap = await getDoc(tRef);
    if (tSnap.exists()) {
      const data = tSnap.data() as Tournament;
      const count = (data.registeredPlayersCount || 0) + 1;
      const slots = Math.max(0, data.maxPlayers - count);
      await updateDoc(tRef, {
        registeredPlayersCount: count,
        slotsLeft: slots
      });
    }
  } catch (e) {
    console.warn("Firestore registration fail, saving to local list", e);
    const allLocal = getLocal<Registration[]>("haseeb_registrations", []);
    allLocal.push(fullReg);
    setLocal("haseeb_registrations", allLocal);

    // Also update local tournament
    const tournaments = getLocal<Tournament[]>("haseeb_tournaments", DEFAULT_TOURNAMENTS);
    const tIndex = tournaments.findIndex(t => t.id === reg.tournamentId);
    if (tIndex >= 0) {
      tournaments[tIndex].registeredPlayersCount += 1;
      tournaments[tIndex].slotsLeft = Math.max(0, tournaments[tIndex].maxPlayers - tournaments[tIndex].registeredPlayersCount);
      setLocal("haseeb_tournaments", tournaments);
    }
  }
}

export async function updateRegistrationStatus(regId: string, status: 'verified' | 'rejected'): Promise<void> {
  try {
    await updateDoc(doc(db, "registrations", regId), { status });
  } catch (e) {
    console.warn("Firestore registration status update fail, saving local", e);
    const allLocal = getLocal<Registration[]>("haseeb_registrations", []);
    const idx = allLocal.findIndex(r => r.id === regId);
    if (idx >= 0) {
      allLocal[idx].status = status;
      setLocal("haseeb_registrations", allLocal);
    }
  }
}

// Match results
export async function getMatchResults(): Promise<MatchResult[]> {
  try {
    const rCol = collection(db, "matchResults");
    const snap = await getDocs(rCol);
    if (snap.empty) {
      return DEFAULT_RESULTS;
    }
    const list: MatchResult[] = [];
    snap.forEach((doc) => {
      list.push({ id: doc.id, ...doc.data() } as MatchResult);
    });
    return list;
  } catch (e) {
    console.warn("Firestore results fetch fail, reading local", e);
    return getLocal<MatchResult[]>("haseeb_results", DEFAULT_RESULTS);
  }
}

export async function saveMatchResult(result: MatchResult): Promise<void> {
  try {
    await setDoc(doc(db, "matchResults", result.id), result);
  } catch (e) {
    console.warn("Firestore save match result fail, saving local", e);
    const local = getLocal<MatchResult[]>("haseeb_results", DEFAULT_RESULTS);
    const idx = local.findIndex(r => r.id === result.id);
    if (idx >= 0) {
      local[idx] = result;
    } else {
      local.push(result);
    }
    setLocal("haseeb_results", local);
  }
}

// Leaderboard
export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const lCol = collection(db, "leaderboard");
    const snap = await getDocs(lCol);
    if (snap.empty) {
      return DEFAULT_LEADERBOARD;
    }
    const list: LeaderboardEntry[] = [];
    snap.forEach((doc) => {
      list.push({ id: doc.id, ...doc.data() } as LeaderboardEntry);
    });
    list.sort((a, b) => b.points - a.points);
    return list;
  } catch (e) {
    console.warn("Firestore leaderboard fetch fail, reading local", e);
    const list = getLocal<LeaderboardEntry[]>("haseeb_leaderboard", DEFAULT_LEADERBOARD);
    list.sort((a, b) => b.points - a.points);
    return list;
  }
}

export async function updateLeaderboardEntry(entry: LeaderboardEntry): Promise<void> {
  try {
    await setDoc(doc(db, "leaderboard", entry.id), entry);
  } catch (e) {
    console.warn("Firestore save leaderboard fail, saving local", e);
    const local = getLocal<LeaderboardEntry[]>("haseeb_leaderboard", DEFAULT_LEADERBOARD);
    const idx = local.findIndex(l => l.id === entry.id);
    if (idx >= 0) {
      local[idx] = entry;
    } else {
      local.push(entry);
    }
    setLocal("haseeb_leaderboard", local);
  }
}

// Announcements
export async function getAnnouncements(): Promise<Announcement[]> {
  try {
    const aCol = collection(db, "announcements");
    const snap = await getDocs(aCol);
    if (snap.empty) {
      return DEFAULT_ANNOUNCEMENTS;
    }
    const list: Announcement[] = [];
    snap.forEach((doc) => {
      list.push({ id: doc.id, ...doc.data() } as Announcement);
    });
    list.sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime());
    return list;
  } catch (e) {
    console.warn("Firestore announcements fetch fail, reading local", e);
    return getLocal<Announcement[]>("haseeb_announcements", DEFAULT_ANNOUNCEMENTS);
  }
}

export async function addAnnouncement(ann: Announcement): Promise<void> {
  try {
    await setDoc(doc(db, "announcements", ann.id), ann);
  } catch (e) {
    console.warn("Firestore save announcement fail, saving local", e);
    const local = getLocal<Announcement[]>("haseeb_announcements", DEFAULT_ANNOUNCEMENTS);
    local.unshift(ann);
    setLocal("haseeb_announcements", local);
  }
}
