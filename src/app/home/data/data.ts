import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';

interface SensorHistory {
  timestamp: number;
  valor: number;
}

@Component({
  selector: 'app-data',
  imports: [
    CommonModule,
    CardModule,
    TableModule,
  ],
  templateUrl: './data.html',
  styleUrl: './data.css',
})

export class Data {
  sensorName = 'Temperatura';
  lastValue = 32.0;
  history: SensorHistory[] = [
    { timestamp: 1213938958, valor: 32.0 },
    { timestamp: 1213938910, valor: 31.8 },
    { timestamp: 1213938800, valor: 32.2 }
  ];
}
