import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';


interface SensorData {
  timestamp: number;
  temperatura: number;
  humedad: number;
  wifi_rssi: number;
  uptime: number;
}

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    CardModule,
    TableModule,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})

export class Dashboard {
  data: SensorData[] = [
    { timestamp: 1213938958, temperatura: 32, humedad: 34.1, wifi_rssi: -26, uptime: 1213 },
    { timestamp: 1213938910, temperatura: 31.8, humedad: 33.7, wifi_rssi: -27, uptime: 1200 },
    { timestamp: 1213938800, temperatura: 32.2, humedad: 34.5, wifi_rssi: -25, uptime: 1180 }
  ];
}
