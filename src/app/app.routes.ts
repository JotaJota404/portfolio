import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Projetos } from './pages/projetos/projetos';
import { Sobre } from './pages/sobre/sobre';
import { Contato } from './pages/contato/contato';

export const routes: Routes = [
    {path:'', redirectTo: 'home', pathMatch: 'full'},
    {path:'home', component: Home},
    {path:'projetos', component: Projetos},
    {path:'sobre', component: Sobre},
    {path:'contato', component: Contato},
    {path:'**', redirectTo: 'home',},
];
