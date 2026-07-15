import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Group, GroupMatch } from '../models/Group.model';


@Component({
  selector: 'app-group',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './group.component.html',
  styleUrl: './group.component.css'
})
export class GroupComponent {

  groups: Group[] = [];

  ngOnInit(): void {
    this.initData();
    this.calculateTables();
  }

  // 🧩 Inicializar datos
  initData() {
    this.groups = [
      {
        name: 'Grupo 1',
        players: [
          { id: '1', name: 'Nafer1 Hernandez1', pj: 0, pg: 0, pp: 0, pts: 0 },
          { id: '2', name: 'Nafer2 Hernandez2', pj: 0, pg: 0, pp: 0, pts: 0 },
          { id: '3', name: 'Nafer3 Hernandez3', pj: 0, pg: 0, pp: 0, pts: 0 },
          { id: '4', name: 'Nafer4 Hernandez4', pj: 0, pg: 0, pp: 0, pts: 0 }
        ],
        matches: [
          { player1: '1', player2: '2', score1: 2, score2: 0 },
          { player1: '3', player2: '4', score1: 2, score2: 0 },
          { player1: '1', player2: '3', score1: 2, score2: 1 },
          { player1: '2', player2: '4', score1: 2, score2: 0 }
        ]
      }
    ];
  }

  // 🧠 Calcular tabla completa
  calculateTables() {
    this.groups.forEach(group => {

      // Reset stats
      group.players.forEach(p => {
        p.pj = 0;
        p.pg = 0;
        p.pp = 0;
        p.pts = 0;
      });

      // Procesar partidos
      group.matches.forEach(match => {
        if (match.score1 == null || match.score2 == null) return;

        const p1 = group.players.find(p => p.id === match.player1);
        const p2 = group.players.find(p => p.id === match.player2);

        if (!p1 || !p2) return;

        // Partidos jugados
        p1.pj++;
        p2.pj++;

        if (match.score1 > match.score2) {
          p1.pg++;
          p2.pp++;
          p1.pts += 2;
        } else {
          p2.pg++;
          p1.pp++;
          p2.pts += 2;
        }
      });

      // Ordenar por puntos
      group.players.sort((a, b) => b.pts - a.pts);
    });
  }

  // 🎯 Obtener nombre del jugador
  getPlayerName(group: Group, id: string): string {
    return group.players.find(p => p.id === id)?.name || '';
  }

  // 🔄 Actualizar resultado (para inputs en UI)
  updateScore(group: Group, match: GroupMatch, s1: number, s2: number) {
    match.score1 = s1;
    match.score2 = s2;

    this.calculateTables();
  }
}