import { Component, signal } from '@angular/core';
import { Round } from '../models/bracket.model';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-bracket',
  imports: [CommonModule],
  templateUrl: './bracket.component.html',
  styleUrls: ['./bracket.component.css'],
})
export class BracketComponent {

  selectedPlayer = signal<string | null>(null);

  rounds: Round[] = [
    {
      name: 'Cuartos',
      matches: [
        {
          id: '1',
          player1: { id: 'A', name: 'Jugador A' },
          player2: { id: 'B', name: 'Jugador B' },
          score1: 7,
          score2: 4,
          winnerId: 'A'
        },
        {
          id: '2',
          player1: { id: 'C', name: 'Jugador C' },
          player2: { id: 'D', name: 'Jugador D' },
          score1: 6,
          score2: 8,
          winnerId: 'D'
        },
        {
          id: '3',
          player1: { id: 'E', name: 'Jugador E' },
          player2: { id: 'F', name: 'Jugador F' },
          score1: 5,
          score2: 7,
          winnerId: 'F'
        },
        {
          id: '4',
          player1: { id: 'G', name: 'Jugador G' },
          player2: { id: 'H', name: 'Jugador H' },
          score1: 3,
          score2: 7,
          winnerId: 'H'
        }
      ]
    },
    {
      name: 'Semifinal',
      matches: [
        {
          id: '5',
          player1: { id: 'A', name: 'Jugador A' },
          player2: { id: 'D', name: 'Jugador D' },
          score1: 5,
          score2: 9,
          winnerId: 'D'
        },
        {
          id: '6',
          player1: { id: 'F', name: 'Jugador F' },
          player2: { id: 'H', name: 'Jugador H' },
          score1: 7,
          score2: 4,
          winnerId: 'F'
        }
      ]
    },
    {
      name: 'Final',
      matches: [
        {
          id: '7',
          player1: { id: 'D', name: 'Jugador D' },
          player2: { id: 'F', name: 'Jugador F' },
          score1: 9,
          score2: 6,
          winnerId: 'D'
        }
      ]
    }
  ];

  selectPlayer(playerId: string) {
    this.selectedPlayer.set(playerId);
  }

  isActive(playerId: string) {
    return this.selectedPlayer() === playerId;
  }
}