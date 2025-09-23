import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BotoneraFooterComponent } from "../../shared/botonera/footer/footer.component";
import { Torneo } from '../../models/torneo.model';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { TipoTorneo } from '../../models/TipoTorneo.model';

@Component({
  selector: 'app-torneo',
  standalone: true,
  imports: [CommonModule, FormsModule, BotoneraFooterComponent],
  templateUrl: './torneo.component.html',
  styleUrl: './torneo.component.css'
})
export class TorneoComponent {

  tiposTorneo:TipoTorneo[] = [];

  botones = [
    {
      label: 'Guardar',
      clase: 'btn-success',
      accion: () => this.guardarTorneo()
    },
    {
      label: 'Cancelar',
      clase: 'btn-secondary',
      accion: () => this.cancelar()
    }
  ];
  torneo:Torneo = {
    nombre:'',
    idTipoTorneo:0,
    descripcion:'',
    fechaInicio:'',
    nombreTipoTorneo:'',
    principal:false
  };

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.cargarTiposTorneo();
  }

  guardarTorneo() {
    if(this.torneo.nombre == null || this.torneo.nombre == "" || this.torneo.fechaInicio == null || this.torneo.fechaInicio == "" || this.torneo.idTipoTorneo == null || this.torneo.idTipoTorneo == 0){
      alert('Debe diligenciar el formulario');
      return;
    }
    
    this.api.post('torneos', this.torneo).subscribe({
      next: () => {
        alert('Torneo guardado');
        window.history.back();
      }
    });
  }

  cargarTiposTorneo() {
    this.api.get<TipoTorneo[]>('torneos/tipos-torneo').subscribe({
      next: (data) => {
        this.tiposTorneo = data;
      }
    });
  }

  cancelar() {
     window.history.back();
  }
}
