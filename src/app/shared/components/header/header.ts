
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';

import { Sites, Site } from '../../../core/services/sites';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header implements OnInit, OnDestroy {

  sites: Site[] = [];
  selectedSiteId = '';
  loadingSites = false;
  siteError = '';

  private selectedSiteSubscription?: Subscription;

  constructor(private sitesService: Sites) {}

  ngOnInit(): void {

    this.selectedSiteSubscription =
      this.sitesService.selectedSite$.subscribe(site => {
        this.selectedSiteId = site?.siteId ?? '';
      });

    this.loadSites();
  }

  loadSites(): void {

    this.loadingSites = true;
    this.siteError = '';

    this.sitesService.getSites().subscribe({

      next: (response: Site[]) => {

        this.sites = response ?? [];

        if (this.sites.length > 0) {

          const savedSiteId = this.sitesService.getSavedSiteId();

          const selectedSite = this.sites.find(
            site => site.siteId === savedSiteId
          ) ?? this.sites[0];

          this.sitesService.setSelectedSite(selectedSite);
        }

        this.loadingSites = false;
      },

      error: error => {

        console.error('Sites API Error:', error);

        this.siteError = 'Unable to load sites.';
        this.loadingSites = false;
      }

    });
  }

  onSiteChange(event: Event): void {

    const siteId = (event.target as HTMLSelectElement).value;

    const selectedSite = this.sites.find(
      site => site.siteId === siteId
    );

    if (selectedSite) {
      this.sitesService.setSelectedSite(selectedSite);
    }
  }

  ngOnDestroy(): void {
    this.selectedSiteSubscription?.unsubscribe();
  }
}
