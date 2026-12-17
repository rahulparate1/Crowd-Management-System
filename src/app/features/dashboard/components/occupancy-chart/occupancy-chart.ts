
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

    const chartData = this.data || [];

    this.barChartData = {
      labels: chartData.map(item =>
        this.formatDubaiTime(item.utc)
      ),
      datasets: [
        {
          label: 'Average Occupancy',
          data: chartData.map(item => Number(item.avg) || 0),
          backgroundColor: '#174b48',
          borderRadius: 6,
          barThickness: 35
        }
      ]
    };
  }

  private formatDubaiTime(timestamp: number): string {

    if (timestamp == null || !Number.isFinite(Number(timestamp))) {
      return 'Invalid date';
    }

    const date = new Date(Number(timestamp) * 1000);

    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dubai',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).format(date);
  }
}
