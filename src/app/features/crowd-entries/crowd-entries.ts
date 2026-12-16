
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';

import { Analytics } from '../../core/services/analytics';
import { Sites } from '../../core/services/sites';

@Component({
  selector: 'app-crowd-entries',
  standalone: true,
  imports: [],
  templateUrl: './crowd-entries.html',
  styleUrl: './crowd-entries.scss'
})
export class CrowdEntries implements OnInit, OnDestroy {

  records: any[] = [];

  loading = false;
  error = '';

  currentPage = 1;
  pageSize = 10;
  totalRecords = 0;
  totalPages = 0;

  private siteSubscription?: Subscription;

  constructor(
    private analyticsService: Analytics,
    private sitesService: Sites
  ) {}

  ngOnInit(): void {
    this.siteSubscription =
      this.sitesService.selectedSite$.subscribe(site => {
        if (site) {
          this.currentPage = 1;
          this.loadEntries(site.siteId);
        }
      });
  }

  loadEntries(siteId: string): void {
    this.loading = true;
    this.error = '';

    const now = Math.floor(Date.now() / 1000);

    const payload = {
      siteId,
      fromUtc: now - 86400,
      toUtc: now,
      pageSize: this.pageSize,
      pageNumber: this.currentPage
    };

    this.analyticsService.getEntryExit(payload).subscribe({
      next: response => {
        console.log('Crowd Entries Response:', response);

        this.records = response.records ?? [];
        this.totalRecords = response.totalRecords ?? 0;
        this.totalPages = response.totalPages ?? 0;

        this.loading = false;
      },
      error: error => {
        console.error('Crowd Entries Error:', error);

        this.error = 'Unable to load crowd entries.';
        this.loading = false;
      }
    });
  }

  changePage(page: number): void {
    const site = this.sitesService.getSelectedSite();

    if (
      !site ||
      page < 1 ||
      page > this.totalPages ||
      page === this.currentPage
    ) {
      return;
    }

    this.currentPage = page;
    this.loadEntries(site.siteId);
  }

  get pages(): number[] {
    return Array.from(
      { length: this.totalPages },
      (_, index) => index + 1
    );
  }

  ngOnDestroy(): void {
    this.siteSubscription?.unsubscribe();
  }
}
