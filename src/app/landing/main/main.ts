import { Component } from '@angular/core';
import { dataExample } from './dataExample/data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main',
  imports: [CommonModule],
  templateUrl: './main.html',
  styleUrl: './main.css'
})
export class Main {
  title = 'Tabla de posiciones'
  dataTable = dataExample

  constructor(){
    console.log(this.dataTable);
  }
}
