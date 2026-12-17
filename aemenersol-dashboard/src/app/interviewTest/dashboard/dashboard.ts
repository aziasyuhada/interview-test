import { ChangeDetectorRef, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ChartSeries, toChartSeries, toUserRows, UserRow } from '../../core/api';
import { AuthService } from '../../core/auth.service';
import { DashboardService } from '../../core/dashboard.service';

const DONUT_COLORS = ['#5c5c5c', '#7a7a7a', '#989898', '#b5b5b5', '#3f3f3f', '#cfcfcf', '#666'];

interface BarItem {
  label: string;
  value: number;
  height: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent implements OnInit, OnDestroy {
  private readonly dashboardService = inject(DashboardService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  loading = true;
  errorMessage = '';
  users: UserRow[] = [];
  bars: BarItem[] = [];
  donutBackground = '#e6e6e6';
  donutLabel = 'Donut chart';
  barLabel = 'Bar chart';

  private subscription?: Subscription;

  ngOnInit(): void {
    this.subscription = this.dashboardService.load().subscribe({
      next: (data) => {
        this.users = toUserRows(data.tableUsers);
        this.applyDonut(toChartSeries(data.chartDonut));
        this.applyBars(toChartSeries(data.chartBar ?? data.chartbar));
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Could not load dashboard data.';
        this.cdr.detectChanges();
      },
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  signOut(): void {
    this.auth.logout();
    void this.router.navigate(['/sign-in']);
  }

  private applyDonut(series: ChartSeries): void {
    const total = series.values.reduce((sum, value) => sum + value, 0);
    if (!total) {
      this.donutBackground = '#e6e6e6';
      this.donutLabel = 'Donut chart has no data';
      return;
    }

    let cursor = 0;
    const stops = series.values.map((value, index) => {
      const start = (cursor / total) * 100;
      cursor += value;
      const end = (cursor / total) * 100;
      const color = DONUT_COLORS[index % DONUT_COLORS.length];
      return `${color} ${start}% ${end}%`;
    });

    this.donutBackground = `conic-gradient(${stops.join(', ')})`;
    this.donutLabel = series.labels
      .map((label, index) => `${label} ${series.values[index]}`)
      .join(', ');
  }

  private applyBars(series: ChartSeries): void {
    const max = Math.max(...series.values, 1);
    this.bars = series.values.map((value, index) => ({
      label: series.labels[index] ?? String(index + 1),
      value,
      height: (value / max) * 100,
    }));
    this.barLabel = this.bars.map((bar) => `${bar.label} ${bar.value}`).join(', ');
  }
}
