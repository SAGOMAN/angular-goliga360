import { Component } from '@angular/core';
import { dataExample } from './dataExample/data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-next-games',
  imports: [CommonModule],
  templateUrl: './next-games.html',
  styleUrl: './next-games.css'
})
export class NextGames {
  title = 'Proximos Partidos'
  dataNextGames = dataExample

  formatearFecha(fecha: string): string {
    const fechaObj = new Date(fecha);
    const opciones: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    
    return fechaObj.toLocaleDateString('es-ES', opciones);
  }
}
