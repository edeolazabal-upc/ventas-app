import { Component, OnInit, ViewChild } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import {
  Chart, PieController, ArcElement, Tooltip, Legend,
  ChartData, ChartOptions
} from 'chart.js';
import { AutoService } from '../../service/auto.service';

Chart.register(PieController, ArcElement, Tooltip, Legend);

@Component({
  selector: 'app-brand-line',
  standalone: true,
  imports: [BaseChartDirective],
  providers: [AutoService],
  templateUrl: './brand-line.component.html',
  styleUrls: ['./brand-line.component.css']
})
export class BrandLineComponent implements OnInit {

  // 👇 Necesario para poder forzar el update del gráfico
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  lineData: ChartData<'line'> = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Total Ventas por Marca',
        backgroundColor: [
          'rgba(255, 99, 132, 0.4)',
          'rgba(54, 162, 235, 0.4)',
          'rgba(85, 12, 175, 0.4)',
        ],
        borderWidth: 3
      }
    ]
  };

  lineOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: { legend: { position: 'top' } }
  };

  constructor(private autoService: AutoService) {}

  ngOnInit(): void {
    this.autoService.getBrandSummary().subscribe(summary => {

      this.lineData.labels = summary.map(s => s.producto);
      this.lineData.datasets[0].data = summary.map(s => s.total);

      // 👇 NECESARIO: forzar renderización tras cambiar los datos
      setTimeout(() => {
        this.chart?.update();
      });
    });
  }
}
