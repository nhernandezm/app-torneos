export interface Jugador {
    id?: number;
    cedula:string;
    nombre: string;
    nombreCompleto:string;
    apellido: string;
    fechaNacimiento?: string; // Formato 'YYYY-MM-DD' o ISO
    genero: string;
    foto?: string;
    fechaRegistro?: Date; // ISO string con fecha y hora
    rankingNacional?:number
  }  