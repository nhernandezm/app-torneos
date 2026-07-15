export interface Player {
  id: string;
  name: string;
}

export interface Match {
  id: string;
  player1: Player;
  player2: Player;
  score1?: number;
  score2?: number;
  winnerId?: string;
}

export interface Round {
  name: string;
  matches: Match[];
}