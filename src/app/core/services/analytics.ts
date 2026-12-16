
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Analytics {
  private apiUrl =
    'https://hiring-dev.internal.kloudspot.com/api/analytics';

  constructor(private http: HttpClient) {}

  getOccupancy(payload: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/occupancy`,
      payload
    );
  }

  getFootfall(payload: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/footfall`,
      payload
    );
  }

  getDwell(payload: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/dwell`,
      payload
    );
  }

  getDemographics(payload: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/demographics`,
      payload
    );
  }

  getEntryExit(payload: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/entry-exit`,
      payload
    );
  }
}
