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

  accionesPorFila: ButtonAccion[] = [{
    label: 'Editar',
    class: 'btn btn-success',
    callback:(data)=>{
      this.editar(data.id)
    }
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
        this.jugadores = data;
      });
  }

  editar(idJugador: number) {
    this.router.navigate(['/editar-jugador',idJugador ]);
  }

  eliminar(jugador: any) {
    console.log('Eliminar', jugador);
  }

}