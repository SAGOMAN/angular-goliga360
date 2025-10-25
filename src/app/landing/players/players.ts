import { Component } from '@angular/core';
import { dataExample } from './dataExample/data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-players',
  imports: [CommonModule],
  templateUrl: './players.html',
  styleUrl: './players.css'
})
export class Players {
  title = 'Goleadores'

  dataPlayers = dataExample

}
