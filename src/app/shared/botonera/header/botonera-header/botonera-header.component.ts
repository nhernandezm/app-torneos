import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonAccion } from '../../../../models/buttonAccion.model';

@Component({
  selector: 'app-botonera-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './botonera-header.component.html',
  styleUrl: './botonera-header.component.css'
})
export class BotoneraHeaderComponent {
  @Input() acciones: ButtonAccion[] = [];
}
