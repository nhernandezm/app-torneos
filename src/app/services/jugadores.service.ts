import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Jugador } from '../models/jugador.model';

@Injectable({
  providedIn: 'root'
})
export class JugadoresService {
  private endpoint = 'jugadores';

  constructor(private api: ApiService) {}

  getJugadores(): Observable<Jugador[]> {
    return this.api.get<Jugador[]>(this.endpoint);
  }

  getJugador(id: number): Observable<Jugador> {
    return this.api.get<Jugador>(`${this.endpoint}/${id}`);
  }

  crearJugador(jugador: Partial<Jugador>): Observable<Jugador> {
    return this.api.post<Jugador>(this.endpoint, jugador);
  }

  actualizarJugador(id: number, jugador: Partial<Jugador>): Observable<Jugador> {
    return this.api.put<Jugador>(`${this.endpoint}/${id}`, jugador);
  }

  eliminarJugador(id: number): Observable<void> {
    return this.api.delete<void>(`${this.endpoint}/${id}`);
  }
}