import { Component } from '@angular/core';
import { LlaveVistaComponent } from "../Llaves/llave-vista/llave-vista.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [LlaveVistaComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
