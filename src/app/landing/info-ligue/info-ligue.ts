import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { dataExample } from './dataExample/data';

@Component({
  selector: 'app-info-ligue',
  imports: [CommonModule],
  templateUrl: './info-ligue.html',
  styleUrl: './info-ligue.css'
})
export class InfoLigue {
  title = 'Información de la Liga'
  dataInfoLigue = dataExample
}
