import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Jugador } from '../../models/jugador.model';
import { BotoneraFooterComponent } from "../../shared/botonera/footer/footer.component";

@Component({
  selector: 'app-nuevo-jugador',
  standalone: true,
  imports: [CommonModule, FormsModule, BotoneraFooterComponent],
  templateUrl: './nuevo-jugador.component.html',
  styleUrls: ['./nuevo-jugador.component.css']
})
export class NuevoJugadorComponent {
  jugador:Jugador = {
    cedula: '',
    nombre: '',
    apellido: '',
    rankingNacional: 0,
    nombreCompleto:'',
    genero: '',
    foto: ''
  };

    botones = [
    {
      label: 'Guardar',
      clase: 'btn-success',
      accion: () => this.guardarJugador()
    },
    {
      label: 'Cancelar',
      clase: 'btn-secondary',
      accion: () => this.cancelar()
    }
  ];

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
     if(
      this.jugador.cedula == null || this.jugador.cedula == "" ||
      this.jugador.nombre == null || this.jugador.nombre == "" ||
      this.jugador.apellido == null || this.jugador.apellido == "" ||
      this.jugador.genero == null || this.jugador.genero == ""
    ){
      alert("Debe diligenciar el formulario");
      return;
    }
    if(this.jugador.fechaNacimiento == ""){
      this.jugador.fechaNacimiento = undefined;
    }
    this.http.post('http://localhost:3000/api/jugadores', this.jugador).subscribe({
      next: () => {
        alert('Jugador guardado');
        this.jugador = { nombreCompleto:'', cedula:'', nombre: '', apellido: '', fechaNacimiento: undefined, rankingNacional: 0, genero: '',foto: '' };
        window.history.back();
      },
      error: err => {
        console.error(err);
        alert('Error al guardar');
      }
    });
  }

  cancelar() {
     window.history.back();
  }
}
