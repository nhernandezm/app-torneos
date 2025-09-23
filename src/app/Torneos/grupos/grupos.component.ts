import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { EquipoGrupos } from '../../models/EquipoGrupos.model';
import { Torneo } from '../../models/torneo.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface GruposPorEquipos {
  nombreGrupo: string;
  grupos: EquipoGrupos[];
}

@Component({
  selector: 'app-grupos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './grupos.component.html',
  styleUrl: './grupos.component.css'
})
export class GruposComponent {
  filter = {idTorneo:0};
  torneos:Torneo[] = [];
  grupos:EquipoGrupos[] = [];
  gruposEquipos:GruposPorEquipos[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.obtenerListaTorneos();
  }

    obtenerListaTorneos(){
      this.api.get<Torneo[]>('torneos')
        .subscribe(data => {
          this.torneos = data;
          let torneoPrincipal = data.filter(t => t.principal);
          if(torneoPrincipal.length > 0){
            this.filter.idTorneo = torneoPrincipal[0].id ?? 0;
            this.obtenerGruposTorneo();
          }          
        });
    }

  obtenerGruposTorneo(){
    this.api.get<EquipoGrupos[]>('grupos/torneo/' + this.filter.idTorneo)
      .subscribe(data => {
        this.grupos = data;
        this.agruparPorEquipo(data);
      });
  }

  agruparPorEquipo(gruposEquipo:EquipoGrupos[]){
    this.gruposEquipos = [];
    let grupos = this.obtenerListadoGrupo(gruposEquipo);
    for (let indexGrupo = 0; indexGrupo < grupos.length; indexGrupo++) {
      const grupoId = grupos[indexGrupo];
      let equipoDelGrupo = gruposEquipo.filter(ge => ge.idGrupo == grupoId);
      if(equipoDelGrupo.length > 0){
        this.gruposEquipos.push({
          nombreGrupo: equipoDelGrupo[0].nombreGrupo,
          grupos : equipoDelGrupo
        });
      }
    }
  }

  obtenerListadoGrupo(gruposEquipo:EquipoGrupos[]):number[]{
    let grupos:number[] = [];
    
    for (let index = 0; index < gruposEquipo.length; index++) {
      const element = gruposEquipo[index];
      if(!grupos.some(ge => ge == element.idGrupo)){
        grupos.push(element.idGrupo);
      }      
    }

    return grupos;
  }
}
