import { Component, OnInit, ViewChild } from '@angular/core';
import { AutoService } from '../../service/auto.service';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-brand-chart',
  standalone: true,
  imports: [BaseChartDirective],
  providers: [AutoService],
  templateUrl: './brand-chart.component.html',
  styleUrls: ['./brand-chart.component.css']
})
export class BrandChartComponent implements OnInit {

  // 👇 Necesario para forzar la actualización del gráfico
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Total Ventas por Marca',
        backgroundColor: [
          'rgba(255, 99, 132, 0.2)',
          'rgba(255, 159, 64, 0.2)',
          'rgba(201, 203, 207, 0.2)'
        ],
        borderColor: [
          'rgb(255, 99, 132)',
          'rgb(255, 159, 64)',
          'rgb(201, 203, 207)'
        ],
        borderWidth: 1
      }
    ]
  };

  barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    scales: {
      y: { beginAtZero: true }
    }
  };

  constructor(private service: AutoService) {}

  ngOnInit(): void {
    this.service.getBrandSummary().subscribe(summary => {

      this.barChartData.labels = summary.map(s => s.producto);
      this.barChartData.datasets[0].data = summary.map(s => s.total);

      // 👇 NECESARIO para que el gráfico se pinte correctamente
      setTimeout(() => {
        this.chart?.update();
      });
    });
  }
}
