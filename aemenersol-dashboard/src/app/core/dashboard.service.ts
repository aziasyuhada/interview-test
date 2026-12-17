import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, of, throwError } from 'rxjs';
import { DASHBOARD_URL, DashboardResponse } from './api';
import { AuthService } from './auth.service';

const LOCAL_DASHBOARD: DashboardResponse = {
  chartDonut: [
    { name: 'Donut 1', value: 25 },
    { name: 'Donut 2', value: 22 },
    { name: 'Donut 3', value: 29 },
    { name: 'Donut 4', value: 8 },
  ],
  chartBar: [
    { name: 'Bar 1', value: 30 },
    { name: 'Bar 2', value: 60 },
    { name: 'Bar 3', value: 56 },
    { name: 'Bar 4', value: 27 },
    { name: 'Bar 5', value: 5 },
    { name: 'Bar 6', value: 29 },
  ],
  tableUsers: [
    { firstName: 'John', lastName: 'Doe', username: 'john_doe' },
    { firstName: 'John', lastName: 'Doe 2', username: 'john_doe2' },
    { firstName: 'John', lastName: 'Doe 3', username: 'john_doe3' },
  ],
};

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  load(): Observable<DashboardResponse> {
    return this.http.get<DashboardResponse>(DASHBOARD_URL).pipe(
      catchError((error) => {
        if (this.auth.isLocalSession()) {
          return of(LOCAL_DASHBOARD);
        }
        return throwError(() => error);
      }),
    );
  }
}
