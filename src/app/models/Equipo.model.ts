import { Jugador } from "./jugador.model";
import { Torneo } from "./torneo.model";

export interface Equipo {
    id?: number;
    nombre: string;
    torneo: Torneo;
    jugadores: Jugador[];
}