import { Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-root',
  imports: [FormsModule, BaseChartDirective],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  updateFrequency = 1000;
  private intervalId?: any;

  chartData: ChartData<'line'> = {
    labels: [],
    datasets: [
      {
        label: 'Live Mock Data',
        data: [],
        borderColor: 'rgb(54,162,235)',
        backgroundColor: 'rgba(54,162,235,0.3)',
        tension: 0.3,
        pointRadius: 0,
      },
    ],
  };

  chartOptions: ChartOptions<'line'> = {
    responsive: true,
    // animation: false,
    scales: {
      x: { ticks: { display: false } },
      y: { min: 0, max: 100 },
    },
  };

  ngAfterViewInit() {
    // Start only after ViewChild available
    this.startUpdates();
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  restartUpdates() {
    clearInterval(this.intervalId);
    this.startUpdates();
  }

  startUpdates() {
    this.intervalId = setInterval(() => {
      this.addLabel('');
      this.addValue(Math.floor(Math.random() * 100));
      this.chart?.update();
    }, this.updateFrequency);
  }

  addValue(value: number) {
    this.chart?.data!.datasets.forEach((dataset) => {
      if (dataset.data.length > 50) {
        dataset.data.shift();
      }
      dataset.data.push(value);
    });
  }

  addLabel(label: string) {
    if (this.chart?.data!.labels!.length! > 50) {
      this.chart?.data!.labels!.shift();
    }
    this.chart?.data!.labels!.push(label);
  }
}
