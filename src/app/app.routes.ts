import { Routes } from '@angular/router';
import { BrandChartComponent } from './component/brand-chart/brand-chart.component';
import { BrandPieComponent } from './component/brand-pie/brand-pie.component';
import { BrandRadarComponent } from './component/brand-radar/brand-radar.component';
import { BrandLineComponent } from './component/brand-line/brand-line.component';

export const routes: Routes = [
 //   {path: '', redirectTo: 'barra', pathMatch: 'full' },
    {path: 'barra', component: BrandChartComponent },
    {path: 'linea', component: BrandLineComponent },
    {path: 'pie', component: BrandPieComponent },
    {path: 'radar', component: BrandRadarComponent },
];