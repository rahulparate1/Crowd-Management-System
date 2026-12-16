
// import { Component, OnInit } from '@angular/core';
// import { Sites, Site } from '../../../core/services/sites';

// @Component({
//   selector: 'app-header',
//   standalone: true,
//   templateUrl: './header.html',
//   styleUrl: './header.scss'
// })
// export class Header implements OnInit {

//   sites: Site[] = [];
//   selectedSiteId = '';
//   loadingSites = false;
//   siteError = '';

//   constructor(private sitesService: Sites) {}

//   ngOnInit(): void {
//     this.loadSites();
//   }

//   loadSites(): void {
//     this.loadingSites = true;
//     this.siteError = '';

//     this.sitesService.getSites().subscribe({
//       next: (response) => {
//         this.sites = response;

//         if (this.sites.length > 0) {
//           const currentSite = this.sitesService.getSelectedSite();

//           const selectedSite = this.sites.find(
//             site => site.siteId === currentSite?.siteId
//           ) ?? this.sites[0];

//           this.selectedSiteId = selectedSite.siteId;
//           this.sitesService.setSelectedSite(selectedSite);
//         }

//         this.loadingSites = false;
//         console.log('Sites API Response:', response);
//          console.log('Sites:', this.sites);
//   console.log('Sites Length:', this.sites.length);
//   console.log('Loading:', this.loadingSites);
//   console.log('Selected Site:', this.selectedSiteId);
//       },
//       error: (error) => {
//         console.error('Sites API Error:', error);
//         this.siteError = 'Unable to load sites';
//         this.loadingSites = false;
//       }
//     });
    
//   }

//   onSiteChange(event: Event): void {
//     const siteId = (event.target as HTMLSelectElement).value;

//     const selectedSite = this.sites.find(
//       site => site.siteId === siteId
//     );

//     if (selectedSite) {
//       this.selectedSiteId = selectedSite.siteId;
//       this.sitesService.setSelectedSite(selectedSite);
//     }
//   }
// }




// import { Component, OnInit, OnDestroy } from '@angular/core';
// import { Subscription } from 'rxjs';

// import { Sites, Site } from '../../../core/services/sites';

// @Component({
//   selector: 'app-header',
//   standalone: true,
//   templateUrl: './header.html',
//   styleUrl: './header.scss'
// })
// export class Header implements OnInit, OnDestroy {

//   sites: Site[] = [];

//   selectedSiteId = '';
//   loadingSites = false;
//   siteError = '';

//   private selectedSiteSubscription?: Subscription;

//   constructor(private sitesService: Sites) {}

//   ngOnInit(): void {
//     this.loadSites();

//     // Keep dropdown synchronized with selected site
//     this.selectedSiteSubscription =
//       this.sitesService.selectedSite$.subscribe(site => {
//         if (site) {
//           this.selectedSiteId = site.siteId;
//         }
//       });
//   }

//   loadSites(): void {
//     this.loadingSites = true;
//     this.siteError = '';

//     this.sitesService.getSites().subscribe({
//       next: (response: Site[]) => {
//         this.sites = response ?? [];

//         if (this.sites.length > 0) {
//           const currentSite = this.sitesService.getSelectedSite();

//           const selectedSite = this.sites.find(
//             site => site.siteId === currentSite?.siteId
//           ) ?? this.sites[0];

//           this.sitesService.setSelectedSite(selectedSite);
//           console.log('SELECTED SITE:', selectedSite);
//         }
// console.log('SITES LOADED:', this.sites);

//         this.loadingSites = false;
        
//       },

//       error: error => {
//         console.error('Sites API Error:', error);

//         this.siteError = 'Unable to load sites.';
//         this.loadingSites = false;
//       }
//     });
//   }

//   onSiteChange(event: Event): void {
//     const siteId = (event.target as HTMLSelectElement).value;

//     const selectedSite = this.sites.find(
//       site => site.siteId === siteId
//     );

//     if (selectedSite) {
//       this.sitesService.setSelectedSite(selectedSite);
//     }
//   }

//   ngOnDestroy(): void {
//     this.selectedSiteSubscription?.unsubscribe();
//   }
// }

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
