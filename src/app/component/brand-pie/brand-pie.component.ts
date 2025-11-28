import { Component, OnInit, ViewChild } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import {
  Chart, PieController, ArcElement, Tooltip, Legend,
  ChartData, ChartOptions
} from 'chart.js';
import { AutoService } from '../../service/auto.service';

Chart.register(PieController, ArcElement, Tooltip, Legend);

@Component({
  selector: 'app-brand-pie',
  standalone: true,
  imports: [BaseChartDirective],
  providers: [AutoService],
  templateUrl: './brand-pie.component.html',
  styleUrls: ['./brand-pie.component.css']
})
export class BrandPieComponent implements OnInit {

  // 👇 Necesario para poder forzar el update del gráfico
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  pieData: ChartData<'pie'> = {
    labels: [],
    datasets: [
      {
        data: [],
        backgroundColor: [
          'rgba(255, 99, 132, 0.4)',
          'rgba(54, 162, 235, 0.4)',
          'rgba(85, 12, 175, 0.4)',
        ],
        borderWidth: 1
      }
    ]
  };

  pieOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: { legend: { position: 'top' } }
  };

  constructor(private autoService: AutoService) {}

  ngOnInit(): void {
    this.autoService.getBrandSummary().subscribe(summary => {

      this.pieData.labels = summary.map(s => s.producto);
      this.pieData.datasets[0].data = summary.map(s => s.total);

      // 👇 NECESARIO: forzar renderización tras cambiar los datos
      setTimeout(() => {
        this.chart?.update();
      });
    });
  }
}
