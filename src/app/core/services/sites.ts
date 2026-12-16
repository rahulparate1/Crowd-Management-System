
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Site {
  siteId: string;
  name: string;
  city: string;
  country: string;
  timezone: string;
  zones: {
    zoneId: string;
    name: string;
    securityLevel: string;
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class Sites {

  private apiUrl = 'https://hiring-dev.internal.kloudspot.com/api/sites';

  private selectedSiteSubject = new BehaviorSubject<Site | null>(null);

  selectedSite$ = this.selectedSiteSubject.asObservable();

  private readonly storageKey = 'selectedSiteId';

  constructor(private http: HttpClient) {}

  // Get all available sites
  getSites(): Observable<Site[]> {
    return this.http.get<Site[]>(this.apiUrl);
  }

  // Save selected site
  setSelectedSite(site: Site): void {
    localStorage.setItem(this.storageKey, site.siteId);
    this.selectedSiteSubject.next(site);
  }

  // Get currently selected site
  getSelectedSite(): Site | null {
    return this.selectedSiteSubject.value;
  }

  // Get previously saved site ID
  getSavedSiteId(): string | null {
    return localStorage.getItem(this.storageKey);
  }

  // Clear selected site during logout
  clearSelectedSite(): void {
    localStorage.removeItem(this.storageKey);
    this.selectedSiteSubject.next(null);
  }
}
