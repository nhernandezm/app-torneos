import { Component } from '@angular/core';
import { ColumnaConfig, TablaComponent } from "../../shared/tabla/tabla.component";
import { ButtonAccion } from '../../models/buttonAccion.model';
import { Router, RouterModule } from '@angular/router';
import { BotoneraHeaderComponent } from "../../shared/botonera/header/botonera-header/botonera-header.component";
import { ApiService } from '../../services/api.service';
import { Torneo } from '../../models/torneo.model';
import { LlavesService } from '../../services/llaves.service';

@Component({
  selector: 'app-listar-torneos',
  standalone: true,
  imports: [TablaComponent, RouterModule, BotoneraHeaderComponent],
  templateUrl: './listar-torneos.component.html',
  styleUrl: './listar-torneos.component.css'
})
export class ListarTorneosComponent {

  acciones: ButtonAccion[] = [{
    label: '➕ Agregar',
    class: 'btn btn-success',
    callback: () => this.router.navigate(['/registrar-torneo'])
  }];

  accionesPorFila: ButtonAccion[] = 
  [
      {
        label: 'Generar llaves',
        class: 'btn btn-success',
        callback:(data)=>{
          this.generarLlaves(data as Torneo)
        }
      },
      {
        label: 'Principal',
        class: 'btn btn-success',
        callback:(data)=>{
          this.marcarComoPrincipal(data as Torneo)
        }
      }
  ];

  columnas: ColumnaConfig[] = [
    { key: 'principal', label: 'Principal', tipo: 'booleano' },
    { key: 'nombre', label: 'Nombre', tipo: 'texto' },
    { key: 'descripcion', label: 'Descripción', tipo: 'texto' },
    { key: 'nombreTipoTorneo', label: 'Tipo', tipo: 'texto' },
    { key: 'fechaInicio', label: 'Fecha inicio', tipo: 'fecha' }
  ];

  torneos:Torneo[] = [];

  constructor(private router: Router,private api: ApiService,private llaveService: LlavesService) {}

  ngOnInit(): void {
    this.obtenerListaTorneos();
  }

  obtenerListaTorneos(){
    this.api.get<Torneo[]>('torneos')
      .subscribe(data => {
        this.torneos = data.map(j => ({
          ...j,
          fecha_nacimiento: new Date(j.fechaInicio).toISOString(),
          fecha_registro: j.fechaRegistro ? new Date(j.fechaRegistro).toISOString() : ''
        }));
      });
  }

  editar(jugador: any) {
    console.log('Editar', jugador);
  }

  eliminar(jugador: any) {
    console.log('Eliminar', jugador);
  }

  generarLlaves(torneo: Torneo) {   
    console.log(torneo);
    this.llaveService.generarLlavesAutomatico(torneo).then((llaves)=>{
      this.llaveService.guardarLlaves(llaves).subscribe({
        next: () => {
          alert('llaves guardado');
        }
      });
      ;
    });    
  }

  marcarComoPrincipal(torneo: Torneo) {   
    this.api.put<Torneo[]>('torneos/marcar-principal/' + torneo.id,{})
      .subscribe(data => {
        alert('Registro actualizado.');
      });  
  }
}
