export interface Jugador {
    id?: number;
    nombre: string;
    nombreCompleto:string;
    apellido: string;
    fechaNacimiento: string; // Formato 'YYYY-MM-DD' o ISO
    rankingNacional: string;
    genero: string;
    foto?: string;
    fechaRegistro?: string; // ISO string con fecha y hora
  }  