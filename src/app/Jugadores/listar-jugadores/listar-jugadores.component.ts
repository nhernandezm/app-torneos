import { Component, OnInit } from '@angular/core';
import { Jugador } from '../../models/jugador.model'; // Ajusta la ruta si es diferente
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ColumnaConfig, TablaComponent, } from "../../shared/tabla/tabla.component";
import { ButtonAccion } from '../../models/buttonAccion.model';
import { BotoneraHeaderComponent } from "../../shared/botonera/header/botonera-header/botonera-header.component";
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-listar-jugadores',
  templateUrl: './listar-jugadores.component.html',
  standalone: true,
  imports: [
    CommonModule, // Para *ngIf, *ngFor
    FormsModule, // Para [(ngModel)]
    RouterModule,
    TablaComponent,
    BotoneraHeaderComponent
],
})
export class ListarJugadoresComponent implements OnInit {
  me = this;
  acciones: ButtonAccion[] = [{
    label: '➕ Agregar',
    class: 'btn btn-success',
    callback: () => this.router.navigate(['/registrar-jugador'])
  }];

  jugadores: Jugador[] = [];
  columnas: ColumnaConfig[] = [
    { key: 'foto', label: 'Foto', tipo: 'imagen' }, 
    { key: 'nombre', label: 'Nombre', tipo: 'texto' }, 
    { key: 'apellido', label: 'Apellido', tipo: 'texto' }, 
    { key: 'fechaNacimiento', label: 'Fecha Nacimiento', tipo: 'fecha' }, 
    { key: 'rankingNacional', label: 'Ranking Nacional', tipo: 'texto' },
    { key: 'genero', label: 'Género', tipo: 'texto' }
  ];

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.api.get<Jugador[]>('jugadores')
      .subscribe(data => {
        this.jugadores = data.map(j => ({
          ...j,
          fecha_nacimiento: new Date(j.fechaNacimiento).toISOString(),
          fecha_registro: j.fechaRegistro ? new Date(j.fechaRegistro).toISOString() : ''
        }));
      });
  }

  editar(jugador: any) {
    this.router.navigate(['/editar-jugador', jugador.id]);
  }

  eliminar(jugador: any) {
    console.log('Eliminar', jugador);
  }

}