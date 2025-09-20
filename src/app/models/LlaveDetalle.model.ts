import { Equipo } from "./Equipo.model";

export interface LlaveDetalle {
    idEncuentros: number;
    idTorneo: number;
    idGrupo: number;
	nombreTorneo:string;
	nombreEquipoLocal:string,
	nombreEquipoVisitante:string,
	puntosLocal:number;
	puntosVisitante:number;
	nombreEquipoGanador:number;
	nivelRonda:number;
	ordenLlave:number;
    vs:string;
    marcador:string;
    nombreGrupo:string;
	idEquipoLocal:number
	idEquipoVisitante:number
	idEquipoGanador:number
	tipoRonda:string;
}