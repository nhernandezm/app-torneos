export interface Torneo {
    id?: number;
    nombre: string;
    descripcion: string;
    fechaInicio: string;
    idTipoTorneo: number;
    nombreTipoTorneo:string;
    principal:boolean;
    fechaRegistro?: string; // ISO string con fecha y hora
}