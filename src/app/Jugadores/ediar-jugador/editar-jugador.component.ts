import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Jugador } from '../../models/jugador.model'; // Ajusta la ruta si es diferente

@Component({
  selector: 'app-editar-jugador',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './editar-jugador.component.html',
})
export class EditarJugadorComponent implements OnInit {
  jugador: Jugador = {
    nombre: '',
    nombreCompleto:'',
    apellido: '',
    fechaNacimiento: '',
    rankingNacional: '',
    genero: '',
    foto: ''
  };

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
    const id = this.route.snapshot.paramMap.get('id');
    this.http.put(`http://localhost:3000/api/jugadores/${id}`, this.jugador)
      .subscribe(() => {
        alert('Jugador actualizado correctamente');
        this.router.navigate(['/ver-jugadores']);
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
}
