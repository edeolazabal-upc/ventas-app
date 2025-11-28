import { Component, OnInit, ViewChild } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import {
  Chart,  ArcElement, Tooltip, Legend,
  ChartData, ChartOptions,
  RadarController
} from 'chart.js';
import { AutoService } from '../../service/auto.service';

Chart.register(RadarController, ArcElement, Tooltip, Legend);

@Component({
  selector: 'app-brand-radar',
  standalone: true,
  imports: [BaseChartDirective],
  providers: [AutoService],
  templateUrl: './brand-radar.component.html',
  styleUrls: ['./brand-radar.component.css']
})
export class BrandRadarComponent implements OnInit {

  // 👇 Necesario para poder forzar el update del gráfico
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  radarData: ChartData<'radar'> = {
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

  radarOptions: ChartOptions<'radar'> = {
    responsive: true,
    plugins: { legend: { position: 'top' } }
  };

  constructor(private autoService: AutoService) {}

  ngOnInit(): void {
    this.autoService.getBrandSummary().subscribe(summary => {

      this.radarData.labels = summary.map(s => s.producto);
      this.radarData.datasets[0].data = summary.map(s => s.total);

      // 👇 NECESARIO: forzar renderización tras cambiar los datos
      setTimeout(() => {
        this.chart?.update();
      });
    });
  }
}
