import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Clasificado } from '../models/clasificado.model';

@Injectable({
  providedIn: 'root'
})
export class ClasificadosService {
  private endpoint = 'clasificados';

  constructor(private api: ApiService) {}

  getClasificadoPorTorneo(idTorneo: number): Observable<Clasificado[]> {
    return this.api.get<Clasificado[]>(`${this.endpoint}/${idTorneo}`);
  }  
}