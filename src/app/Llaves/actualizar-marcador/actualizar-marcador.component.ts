import { Component, Inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Marcador } from '../../models/Marcador.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { LlavesService } from '../../services/llaves.service';

@Component({
  selector: 'app-actualizar-marcador',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './actualizar-marcador.component.html',
  styleUrl: './actualizar-marcador.component.css'
})
export class ActualizarMarcadorComponent {

  @Input() idEncuentro: number = 0;

  marcador:Marcador = {
    idEncuentro: 0,  // aquí le pasas el encuentro
    puntosLocal: 0,
    puntosVisitante: 0,
    nombreEquipoLocal:'',
    nombreEquipoVisitante:''
  };

  constructor(
    public dialogRef: MatDialogRef<ActualizarMarcadorComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,private llaveService: LlavesService
  ) {
    // ⚡ aquí recibes el idEncuentro
    this.marcador.idEncuentro = data.idEncuentro;
    this.marcador.nombreEquipoLocal = data.nombreEquipoLocal;
    this.marcador.nombreEquipoVisitante = data.nombreEquipoVisitante;
  }

  guardarMarcador() {
    this.llaveService.guardarMarcador(this.marcador).subscribe(() =>{
      alert("Marcador actualizado.");
      this.dialogRef.close(true);
    });
  }

  cerrar() {
    this.dialogRef.close();
  }

}
