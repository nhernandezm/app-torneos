import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Jugador } from '../../models/jugador.model';
import { BotoneraFooterComponent } from "../../shared/botonera/footer/footer.component"; // Ajusta la ruta si es diferente

@Component({
  selector: 'app-editar-jugador',
  standalone: true,
  imports: [CommonModule, FormsModule, BotoneraFooterComponent],
  templateUrl: './editar-jugador.component.html',
})
export class EditarJugadorComponent implements OnInit {
  jugador: Jugador = {
    cedula: '',
    nombreCompleto:'',
    nombre: '',
    apellido: '',
    fechaNacimiento: '',
    rankingNacional: 0,
    genero: '',
    foto: ''
  };

    botones = [
    {
      label: 'Guardar',
      clase: 'btn-success',
      accion: () => this.actualizarJugador()
    },
    {
      label: 'Cancelar',
      clase: 'btn-secondary',
      accion: () => this.cancelar()
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.http.get<Jugador>(`http://localhost:3000/api/jugadores/${id}`)
        .subscribe(data => {
          this.jugador = data;
        });
    }
  }

  actualizarJugador(): void {

     if(
      this.jugador.cedula == null || this.jugador.cedula == "" ||
      this.jugador.nombre == null || this.jugador.nombre == "" ||
      this.jugador.apellido == null || this.jugador.apellido == "" ||
      this.jugador.genero == null || this.jugador.genero == ""
    ){
      alert("Debe diligenciar el formulario");
      return;
    }

    const id = this.route.snapshot.paramMap.get('id');
    this.http.put(`http://localhost:3000/api/jugadores/${id}`, this.jugador)
      .subscribe(() => {
        alert('Jugador actualizado correctamente');
        window.history.back();
      });
  }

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

  cancelar() {
     window.history.back();
  }
}
