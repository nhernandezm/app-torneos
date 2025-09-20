export interface TipoTorneo {
    id?: number;
    nombre:string;
    descripcion:string;
    cantidadGrupos:number;
    maxCantidadEquipos:number;
    numEquiposPorGrupo:number;
    numParticipantePorEquipo:number;
    numClasificadosPorGrupo:number;
    tipoClasificacionPrimeraFace:string;
}