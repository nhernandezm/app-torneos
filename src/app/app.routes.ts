import { Routes } from '@angular/router';
import { LayoutComponent } from './shared/layout/layout.component';
import { NuevoJugadorComponent } from './Jugadores/nuevo-jugador/nuevo-jugador.component';
import { HomeComponent } from './home/home.component';
import { ListarJugadoresComponent } from './Jugadores/listar-jugadores/listar-jugadores.component';
import { EditarJugadorComponent } from './Jugadores/ediar-jugador/editar-jugador.component';
import { TorneoComponent } from './Torneos/torneo/torneo.component'
import { ListarTorneosComponent } from './Torneos/listar-torneos/listar-torneos.component';
import { LlavesComponent } from './Llaves/llaves/llaves.component';
import { GruposComponent } from './Torneos/grupos/grupos.component';
import { LlaveVistaComponent } from './Llaves/llave-vista/llave-vista.component';
import { BracketComponent } from './bracket/bracket.component';
import { GroupComponent } from './grupos/group.component';

export const routes: Routes = [
    {
        path: '', 
        component: LayoutComponent, 
        children: [
            { path: 'inicio', component: HomeComponent , data: { titulo: 'Inicio' } },
            { path: 'registrar-jugador', component: NuevoJugadorComponent, data: { titulo: 'Registrar Jugador' } },
            { path: '', redirectTo: 'inicio', pathMatch: 'full' , data: { titulo: 'Inicio' } },
            { path: 'listar-jugadores', component: ListarJugadoresComponent, data: { titulo: 'Lista de Jugadores' } },
            { path: 'editar-jugador/:id', component: EditarJugadorComponent ,data: { titulo: 'Editar Jugador' }},
            { path: 'listar-torneos', component: ListarTorneosComponent, data: { titulo: 'Torneos' } },
            { path: 'registrar-torneo', component: TorneoComponent, data: { titulo: 'Nuevo torneo' } },
            { path: 'listar-llaves', component: LlavesComponent, data: { titulo: 'Llaves' } },
            { path: 'vista-llaves', component: LlaveVistaComponent, data: { titulo: 'Vista Llaves' } },
            { path: 'listar-grupos', component: GruposComponent, data: { titulo: 'Grupos' } },
            { path: 'vista-llaves-Bracket', component: BracketComponent, data: { titulo: 'Bracket' } },
            { path: 'grupos', component: GroupComponent, data: { titulo: 'Grupos' } },
        ] 
    }
];