import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface BotonConfig {
  label: string;
  clase?: string; // opcional: btn-primary, btn-danger, etc.
  accion: () => void;
}

@Component({
  selector: 'app-botonera-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class BotoneraFooterComponent {
  @Input() botones: BotonConfig[] = [];
}
