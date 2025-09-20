import { Equipo } from "./Equipo.model";

export interface Llave {
    id?: number;
    equipo1: Equipo;
    equipo2: Equipo;
    nivelRonda:number;
    ordenLlave:number;
    numeroGrupo:number;
}