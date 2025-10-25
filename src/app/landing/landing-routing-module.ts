import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Main } from './main/main';
import { Players } from './players/players';
import { NextGames } from './next-games/next-games';
import { InfoLigue } from './info-ligue/info-ligue';
import { Welcome } from './welcome/welcome';

const routes: Routes = [
  {
    path: 'bienvenida',
    component: Welcome
  },
  {
    path: 'tabla-posiciones',
    component: Main
  },
  {
    path: 'jugadores',
    component: Players
  },
  {
    path: 'informacion-liga',
    component:InfoLigue
  },
  {
    path: 'proximos-partidos',
    component: NextGames
  },
  {
    path: '',
    redirectTo: 'bienvenida',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'bienvenida',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LandingRoutingModule { }
