import { Injectable } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';
import { Llave } from '../models/Llave.model';
import { JugadoresService } from './jugadores.service';
import { Equipo } from '../models/Equipo.model';
import { Torneo } from '../models/torneo.model';
import { ApiService } from './api.service';
import { LlaveDetalle } from '../models/LlaveDetalle.model';
import { TipoTorneo } from '../models/TipoTorneo.model';
import { Marcador } from '../models/Marcador.model';

@Injectable({
  providedIn: 'root'
})
export class LlavesService {
    private endpoint = 'llaves';

  constructor(private jugadoresService: JugadoresService, private api: ApiService) {}

  async generarLlavesAutomatico(torneo:Torneo): Promise<Llave[]> {
    let llaves:Llave[] = [];

    let tipoTorneo = await this.cargarTipoTorneo(torneo);
    
    let jugadores = await this.cargarJugadores();
    let indexEquipo1 = 0;
    let indexEquipo2 = 1;
    let ordenLLave = 1;
    let numeroGrupo = 1;
    let contadorDeEquipoGrupo = 0;
    let cantidadEquipoPorGrupo = tipoTorneo.numEquiposPorGrupo;
    let maxCantidadEquipos = tipoTorneo.maxCantidadEquipos;

    jugadores.forEach(element => {
      if(indexEquipo2 < jugadores.length){ 
        if(indexEquipo2 < maxCantidadEquipos){
            let equipo1:Equipo = {
              nombre:jugadores[indexEquipo1].nombreCompleto,
              torneo : torneo,
              jugadores : [jugadores[indexEquipo1]]
            };
    
            let equipo2:Equipo = {
                nombre:jugadores[indexEquipo2].nombreCompleto,
                torneo : torneo,
                jugadores : [jugadores[indexEquipo2]]
            };

            let llave:Llave = {
                equipo1:equipo1,
                equipo2:equipo2,
                ordenLlave:ordenLLave,
                nivelRonda:1,
                numeroGrupo:numeroGrupo
            };

            indexEquipo1 = indexEquipo1 + 2;
            indexEquipo2 = indexEquipo2 + 2;
            llaves.push(llave);

            contadorDeEquipoGrupo= contadorDeEquipoGrupo + 2;
            if(contadorDeEquipoGrupo >= cantidadEquipoPorGrupo){
              contadorDeEquipoGrupo = 0;
              numeroGrupo++;
            }
            ordenLLave++;
        }
      }
    });
    return llaves;
  }

  async cargarJugadores() {
    return await firstValueFrom(this.jugadoresService.getJugadores()).catch(() => []);
  }

  guardarLlaves(llaves:Llave[]): Observable<Llave[]> {    
    return this.api.post<Llave[]>(this.endpoint, llaves);
  }

  obtenerLlaves(): Observable<LlaveDetalle[]> {    
    return this.api.get<LlaveDetalle[]>(this.endpoint);
  }

  async cargarTipoTorneo(torneo: Torneo): Promise<TipoTorneo> {
    return await firstValueFrom(
      this.api.get<TipoTorneo>("torneos/tipo-torneo/" + torneo.id)
    );
  }

  guardarMarcador(marcador:Marcador): Observable<Llave[]> {
    return this.api.post<Llave[]>(this.endpoint +"/actualizar-marcador", marcador);
  }

  obtenerLlavesPorTroneo(idTorneo:number): Observable<LlaveDetalle[]> {    
    return this.api.get<LlaveDetalle[]>(this.endpoint + "/torneo/" + idTorneo);
  }
}