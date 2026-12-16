
import { Component, Input, OnChanges } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import {
  Chart,
  ChartConfiguration,
  registerables
} from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-demographics-chart',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './demographics-chart.html',
  styleUrl: './demographics-chart.scss'
})
export class DemographicsChartComponent implements OnChanges {

  @Input() data: any[] = [];

  maleCount = 0;
  femaleCount = 0;

  doughnutChartType: 'doughnut' = 'doughnut';

  doughnutChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Male', 'Female'],
    datasets: [{
      data: [0, 0],
      backgroundColor: ['#174b48', '#66aaa5'],
      borderWidth: 0
    }]
  };

  doughnutChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom'
      }
    }
  };

  ngOnChanges(): void {

    this.maleCount = this.data.reduce(
      (total, item) => total + Number(item.male || 0), 0
    );

    this.femaleCount = this.data.reduce(
      (total, item) => total + Number(item.female || 0), 0
    );

    this.doughnutChartData = {
      labels: ['Male', 'Female'],
      datasets: [{
        data: [this.maleCount, this.femaleCount],
        backgroundColor: ['#174b48', '#66aaa5'],
        borderWidth: 0
      }]
    };
  }

  get hasData(): boolean {
    return this.maleCount > 0 || this.femaleCount > 0;
  }
}
