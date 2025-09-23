import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Jugador } from '../models/jugador.model';
import { Torneo } from '../models/torneo.model';

@Injectable({
  providedIn: 'root'
})
export class TorneoService {
  private endpoint = 'torneos';

  constructor(private api: ApiService) {}

  getTipoTorneo(id: number): Observable<Jugador> {
    return this.api.get<Jugador>(`${this.endpoint}/tipo-torneo/${id}`);
  }

  obtenerListaTorneos():Observable<Torneo[]> {
    return this.api.get<Torneo[]>(`${this.endpoint}`);
  }
  
}