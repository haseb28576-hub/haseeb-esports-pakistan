export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  phone?: string;
  gameUid?: string;
  teamName?: string;
  role: 'user' | 'admin';
}

export interface Tournament {
  id: string;
  title: string;
  game: 'Free Fire' | 'PUBG Mobile';
  mode: 'Solo' | 'Duo' | 'Squad';
  dateTime: string;
  entryFee: number; // in PKR
  prizePool: number; // in PKR
  image: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  roomId?: string;
  roomPassword?: string;
  registeredPlayersCount: number;
  maxPlayers: number;
  slotsLeft: number;
  map: string;
  rules: string[];
}

export interface Registration {
  id: string;
  tournamentId: string;
  tournamentTitle: string;
  userId: string;
  fullName: string;
  phone: string;
  game: 'Free Fire' | 'PUBG Mobile';
  gameUid: string;
  teamName?: string;
  paymentMethod: 'JazzCash' | 'Easypaisa';
  trxId: string;
  screenshotUrl?: string; // Base64 or mock URL representation
  status: 'pending' | 'verified' | 'rejected';
  timestamp: any; // Firestore timestamp
}

export interface MatchResult {
  id: string;
  tournamentId: string;
  tournamentTitle: string;
  game: 'Free Fire' | 'PUBG Mobile';
  dateTime: string;
  winners: {
    rank: number;
    teamName: string;
    playerNames: string;
    kills: number;
    points: number;
    prize: string;
  }[];
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  teamName: string;
  matchesPlayed: number;
  wins: number;
  totalKills: number;
  points: number;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  dateTime: string;
}
