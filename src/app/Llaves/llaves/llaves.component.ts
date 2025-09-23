import { Component } from '@angular/core';
import { ColumnaConfig, TablaComponent } from '../../shared/tabla/tabla.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LlaveDetalle } from '../../models/LlaveDetalle.model';
import { LlavesService } from '../../services/llaves.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ActualizarMarcadorComponent } from '../actualizar-marcador/actualizar-marcador.component';
import { ButtonAccion } from '../../models/buttonAccion.model';
import { TorneoService } from '../../services/torneo.service';
import { Torneo } from '../../models/torneo.model';

@Component({
  selector: 'app-llaves',
  standalone: true,
  imports: [TablaComponent,    CommonModule, // Para *ngIf, *ngFor
      FormsModule, // Para [(ngModel)]
      RouterModule,
      TablaComponent,],
  templateUrl: './llaves.component.html',
  styleUrl: './llaves.component.css'
})
export class LlavesComponent {
  filter = {idTorneo:0};
  torneos:Torneo[] = [];
  
  accionesPorFila: ButtonAccion[] = [{
      label: 'Actualizar macador',
      class: 'btn btn-success',
      callback:(data)=>{
        this.abrirActualizarMarcador(data.idEncuentros,data.nombreEquipoLocal,data.nombreEquipoVisitante)
      }
    }];

    llaves: LlaveDetalle[] = [];

    columnas: ColumnaConfig[] = [
      { key: 'nombreTorneo', label: 'Torneo', tipo: 'texto' }, 
      { key: 'nombreGrupo', label: 'Grupo', tipo: 'texto' }, 
      { key: 'vs', label: 'Encuentro', tipo: 'texto' },  
      { key: 'marcador', label: 'Marcador', tipo: 'texto' },  
      { key: 'nombreEquipoGanador', label: 'Ganador', tipo: 'texto' }, 
      { key: 'nivelRonda', label: 'Ronda', tipo: 'texto' }
    ];

    constructor(private llaveService: LlavesService,private torneoService:TorneoService,private dialog: MatDialog) {}

    ngOnInit(): void {
        this.obtenerListaTorneos();
    }

    obtenerListaTorneos(){
      this.torneoService.obtenerListaTorneos()
        .subscribe(data => {
          this.torneos = data;
          let torneoPrincipal = data.filter(t => t.principal);
          if(torneoPrincipal.length > 0){
            this.filter.idTorneo = torneoPrincipal[0].id ?? 0;
            this.obtenerListaLlaves();
          }          
        });
    }
    
    obtenerListaLlaves(){
        this.llaveService.obtenerLlavesPorTroneo(this.filter.idTorneo)
          .subscribe(data => {
            this.llaves = data.map(j => ({
              ...j,
              marcador: j.puntosLocal +" - "+j.puntosVisitante,
              vs: j.nombreEquipoLocal +" VS "+j.nombreEquipoVisitante
            }));
          });
      }

      abrirActualizarMarcador(encuentroId: number,nombreEquipoVisitante:string,nombreEquipoLocal:string) {

        const dialogRef = this.dialog.open(ActualizarMarcadorComponent, {
          width: '400px',
          panelClass: 'marcador-dialog',
          data: { idEncuentro: encuentroId,nombreEquipoLocal:nombreEquipoLocal, nombreEquipoVisitante:nombreEquipoVisitante } // ⚡️ pasamos el ID al modal
        });
    
        dialogRef.afterClosed().subscribe(result => {
          if (result) {
            this.obtenerListaLlaves(); // recarga la tabla
          } else {
            console.log("❌ Modal cerrado sin guardar cambios");
          }
        });
        
      }

}
