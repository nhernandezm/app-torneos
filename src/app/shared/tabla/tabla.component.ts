import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonAccion } from '../../models/buttonAccion.model';

export interface ColumnaConfig {
  key: string;
  label: string;
  tipo: 'texto' | 'numero' | 'fecha' | 'booleano' | 'imagen';
}

@Component({
  selector: 'app-tabla',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabla.component.html',
  styleUrl: './tabla.component.css'
})
export class TablaComponent {
  @Input() columnas: ColumnaConfig[] = [];
  @Input() data: any[] = [];
  @Input() mostrarAcciones: boolean = false;
  @Input() onEditar?: (item: any) => void;
  @Input() onEliminar?: (item: any) => void;
  @Input() accionesAdicionales: ButtonAccion[] = [];
}