import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-nuevo-jugador',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './nuevo-jugador.component.html',
  styleUrls: ['./nuevo-jugador.component.css']
})
export class NuevoJugadorComponent {
  jugador = {
    cedula: '',
    nombre: '',
    apellido: '',
    fechaNacimiento: '',
    rankingNacional: 0,
    genero: '',
    foto: ''
  };

  constructor(private http: HttpClient) {}
  
  procesarImagen(event: any): void {
    const archivo = event.target.files[0];
    if (archivo) {
      const lector = new FileReader();
      lector.onload = () => {
        this.jugador.foto = lector.result as string;
      };
      lector.readAsDataURL(archivo);
    }
  }

  guardarJugador() {
    this.http.post('http://localhost:3000/api/jugadores', this.jugador).subscribe({
      next: () => {
        alert('Jugador guardado');
        this.jugador = {cedula:'', nombre: '', apellido: '', fechaNacimiento: '', rankingNacional: 0, genero: '',foto: '' };
      },
      error: err => {
        console.error(err);
        alert('Error al guardar');
      }
    });
  }
}
