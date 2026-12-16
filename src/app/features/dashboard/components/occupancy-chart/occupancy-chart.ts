
import { Component, Input, OnChanges } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import {
  Chart,
  ChartConfiguration,
  registerables
} from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-occupancy-chart',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './occupancy-chart.html',
  styleUrl: './occupancy-chart.scss'
})
export class OccupancyChartComponent implements OnChanges {

  @Input() data: any[] = [];

  barChartType: 'bar' = 'bar';

  barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [
      {
        label: 'Average Occupancy',
        data: [],
        backgroundColor: '#174b48',
        borderRadius: 6,
        barThickness: 35
      }
    ]
  };

  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Average Occupancy'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Time'
        }
      }
    }
  };

  ngOnChanges(): void {
    this.barChartData = {
      labels: this.data.map(item => item.local),
      datasets: [
        {
          label: 'Average Occupancy',
          data: this.data.map(item => Number(item.avg)),
          backgroundColor: '#174b48',
          borderRadius: 6,
          barThickness: 35
        }
      ]
    };
  }
}
