export interface GroupPlayer {
  id: string;
  name: string;
  pj: number;
  pg: number;
  pp: number;
  pts: number;
}

export interface GroupMatch {
  player1: string;
  player2: string;
  score1?: number;
  score2?: number;
}

export interface Group {
  name: string;
  players: GroupPlayer[];
  matches: GroupMatch[];
}