import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Torneo } from '../../models/torneo.model';
import { ApiService } from '../../services/api.service';
import { Grupo } from '../../models/Grupo.model';
import { LlaveDetalle } from '../../models/LlaveDetalle.model';
import { LlavesService } from '../../services/llaves.service';
import { MatDialog } from '@angular/material/dialog';
import { ActualizarMarcadorComponent } from '../actualizar-marcador/actualizar-marcador.component';
import { ClasificadosService } from '../../services/clasificados.service';
import { Clasificado } from '../../models/clasificado.model';


export interface GrupoLlaves {
  idGrupo:number;
  nombreGrupo:string;
  llavesGrupoGanadores: LlaveDetalle[],
  llavesGrupoPerdedores: LlaveDetalle[],
  llavesGrupoFinalista: LlaveDetalle[],
  llavesGrupoPerdedorGanador : LlaveDetalle[]
}

export interface TorneoRondas {
  idTorneo:number;
  ronda:number;
  grupollaves: GrupoLlaves[],
  nombreGrupo:string
}

@Component({
  selector: 'app-llave-vista',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './llave-vista.component.html',
  styleUrl: './llave-vista.component.css'
})
export class LlaveVistaComponent {
  filter = {
    id_torneo:0
  }

  torneos:Torneo[] = [];
  grupos:Grupo[] = [];
  llaves: LlaveDetalle[] = [];
  llavesPorRonda: TorneoRondas[] = [];
  clasificados: Clasificado[] = [];

  ngOnInit(): void {
    this.obtenerListaTorneos();
  }
  
  constructor(private api: ApiService,private llaveService: LlavesService,private dialog: MatDialog, private clasificadosService: ClasificadosService) {}  

  obtenerListaTorneos(){
    this.api.get<Torneo[]>('torneos')
      .subscribe(data => {
        this.torneos = data;
        let torneoPrincipal = data.filter(t => t.principal);
        if(torneoPrincipal.length > 0){
          this.filter.id_torneo = torneoPrincipal[0].id ?? 0;
          this.obtenerListaLlaves();
        }   
      });
  }

  obtenerListaGrupos(){
    this.api.get<Grupo[]>('grupos/torneo/' + this.filter.id_torneo)
      .subscribe(data => {
        this.grupos = data;
      });
  }

  crearDiagrama(){
    this.llavesPorRonda = [];
    this.obtenerListaLlaves();
  }

  obtenerListaLlaves(){
    this.llaveService.obtenerLlavesPorTroneo(this.filter.id_torneo)
      .subscribe(data => {
        this.llaves = data.map(j => ({
          ...j,
          marcador: j.puntosLocal +" - "+j.puntosVisitante,
          vs: j.nombreEquipoLocal +" VS "+j.nombreEquipoVisitante
        }));

        this.agruparLlavesPorRonda(this.llaves);
      });

      this.obtenerListaClasificados();
  }
  
  agruparLlavesPorRonda(llaves:LlaveDetalle[]){
    let rondaMayor = this.getMaxRonda(llaves);

    for (let index = 1; index <= rondaMayor; index++) {
      let llavesPorRonda = this.getLlavesPorRonda(llaves,index);
      if(llavesPorRonda.length > 0){
        let grupollaves:GrupoLlaves[] = [];
        for (let j = 0; j < llavesPorRonda.length; j++) {
          if(!grupollaves.some(g => g.idGrupo == llavesPorRonda[j].idGrupo)){
            const gruposRonda = this.getGruposPorRonda(llavesPorRonda,index,llavesPorRonda[j].idGrupo);   
          
          if(gruposRonda.length > 0){
            grupollaves.push({
              idGrupo:llavesPorRonda[j].idGrupo,
              llavesGrupoGanadores : gruposRonda.filter(l => l.tipoRonda == 'Normal' || l.tipoRonda == 'Ganadores'),
              llavesGrupoPerdedores: gruposRonda.filter(l => l.tipoRonda == 'Perdedores'),
              llavesGrupoPerdedorGanador: gruposRonda.filter(l => l.tipoRonda == 'Perdedore2'),
              llavesGrupoFinalista: gruposRonda.filter(l => l.tipoRonda == 'Final'),
              nombreGrupo : llavesPorRonda[j].nombreGrupo
            });
          }
          }          
        }     
        
        if(grupollaves.length > 0){
          this.llavesPorRonda.push({
            idTorneo:1,
            grupollaves: grupollaves,
            ronda: index,
            nombreGrupo:grupollaves[0].nombreGrupo
          });

        }
      }
    }
  }

  getLlavesPorRonda(llaves:LlaveDetalle[],numeroRonda:number):LlaveDetalle[]{
    return llaves.filter(ll => ll.nivelRonda == numeroRonda);
  }

  getGruposPorRonda(llaves:LlaveDetalle[],numeroRonda:number,idGrupo:number){
    return llaves.filter(ll => ll.idGrupo == idGrupo && ll.nivelRonda == numeroRonda);
  }

  getMaxRonda(llaves:LlaveDetalle[]):number{
    llaves.sort(function (a, b){
      return b.nivelRonda - a.nivelRonda;
    });
    return llaves[0].nivelRonda;
  }

  abrirActualizarMarcador(encuentroId: number,nombreEquipoVisitante:string,nombreEquipoLocal:string) {
      const dialogRef = this.dialog.open(ActualizarMarcadorComponent, {
        width: '400px',
        panelClass: 'marcador-dialog',
        data: { idEncuentro: encuentroId,nombreEquipoLocal:nombreEquipoLocal, nombreEquipoVisitante:nombreEquipoVisitante } // ⚡️ pasamos el ID al modal
      });
  
      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.crearDiagrama(); // recarga la tabla
        } else {
          console.log("❌ Modal cerrado sin guardar cambios");
        }
      });
      
    }

    obtenerListaClasificados(){
      this.clasificadosService.getClasificadoPorTorneo(this.filter.id_torneo)
        .subscribe(data => {
          this.clasificados = data;
        });
    }
}
