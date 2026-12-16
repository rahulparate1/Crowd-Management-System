
// // import { Component, OnInit } from '@angular/core';
// // import { Analytics } from '../../../core/services/analytics';
// // import { OccupancyChartComponent } from '../components/occupancy-chart/occupancy-chart';

// // // @Component({
// // //   selector: 'app-overview',
// // //   standalone: true,
// // //   templateUrl: './overview.html',
// // //   styleUrl: './overview.scss'
// // // })
// // @Component({
// //   selector: 'app-overview',
// //   standalone: true,
// //   imports: [OccupancyChartComponent],
// //   templateUrl: './overview.html',
// //   styleUrl: './overview.scss'
// // })
// // export class Overview implements OnInit {

// //   occupancyData: any[] = [];
// //   occupancyLoading = false;
// //   occupancyError = '';

// //   metrics = [
// //     {
// //       title: 'Total Footfall',
// //       value: '—',
// //       subtitle: 'Visitors recorded',
// //       icon: '↗'
// //     },
// //     {
// //       title: 'Current Occupancy',
// //       value: '—',
// //       subtitle: 'People currently present',
// //       icon: '♙'
// //     },
// //     {
// //       title: 'Average Dwell Time',
// //       value: '—',
// //       subtitle: 'Average visit duration',
// //       icon: '◷'
// //     },
// //     {
// //       title: 'Entry / Exit',
// //       value: '—',
// //       subtitle: 'Total movement',
// //       icon: '⇄'
// //     }
// //   ];

// //   constructor(private analyticsService: Analytics) {}

// //   ngOnInit(): void {
// //     this.loadOccupancy();
// //   }

// //   loadOccupancy(): void {
// //     this.occupancyLoading = true;
// //     this.occupancyError = '';

// //     const now = Math.floor(Date.now() / 1000);

// //     const payload = {
// //       siteId: '8bd0d580-fdac-44a4-a6e4-367253099c4e',
// //       fromUtc: now - 86400,
// //       toUtc: now
// //     };

// //     this.analyticsService.getOccupancy(payload).subscribe({
// //       next: (response) => {
// //         console.log('Occupancy API Response:', response);

// //         this.occupancyData = response.buckets ?? [];

// //         this.occupancyLoading = false;
// //       },
// //       error: (error) => {
// //         console.error('Occupancy API Error:', error);

// //         this.occupancyError = 'Unable to load occupancy data.';
// //         this.occupancyLoading = false;
// //       }
// //     });
// //   }
// // }




// import { Component, OnInit, OnDestroy } from '@angular/core';
// import { Subscription } from 'rxjs';

// import { Analytics } from '../../../core/services/analytics';
// import { Sites } from '../../../core/services/sites';
// import { OccupancyChartComponent } from '../components/occupancy-chart/occupancy-chart';

// @Component({
//   selector: 'app-overview',
//   standalone: true,
//   imports: [OccupancyChartComponent],
//   templateUrl: './overview.html',
//   styleUrl: './overview.scss'
// })
// export class Overview implements OnInit, OnDestroy {

//   occupancyData: any[] = [];
//   occupancyLoading = false;
//   occupancyError = '';

//   private siteSubscription?: Subscription;

//   metrics = [
//     {
//       title: 'Total Footfall',
//       value: '—',
//       subtitle: 'Visitors recorded',
//       icon: '↗'
//     },
//     {
//       title: 'Current Occupancy',
//       value: '—',
//       subtitle: 'People currently present',
//       icon: '♙'
//     },
//     {
//       title: 'Average Dwell Time',
//       value: '—',
//       subtitle: 'Average visit duration',
//       icon: '◷'
//     },
//     {
//       title: 'Entry / Exit',
//       value: '—',
//       subtitle: 'Total movement',
//       icon: '⇄'
//     }
//   ];

//   constructor(
//     private analyticsService: Analytics,
//     private sitesService: Sites
//   ) {}

//   ngOnInit(): void {
//     this.siteSubscription = this.sitesService.selectedSite$.subscribe(site => {
//       if (site) {
//         this.loadOccupancy(site.siteId);
//       }
//     });
//   }

//   loadOccupancy(siteId: string): void {
//     this.occupancyLoading = true;
//     this.occupancyError = '';
//     this.occupancyData = [];

//     const now = Math.floor(Date.now() / 1000);

//     const payload = {
//       siteId: siteId,
//       fromUtc: now - 86400,
//       toUtc: now
//     };

//     this.analyticsService.getOccupancy(payload).subscribe({
//       next: (response) => {
//         console.log('Occupancy API Response:', response);

//         this.occupancyData = response.buckets ?? [];
//         this.occupancyLoading = false;
//       },
//       error: (error) => {
//         console.error('Occupancy API Error:', error);

//         this.occupancyError = 'Unable to load occupancy data.';
//         this.occupancyLoading = false;
//       }
//     });
//   }

//   ngOnDestroy(): void {
//     this.siteSubscription?.unsubscribe();
//   }
// }

// import { Component, OnInit, OnDestroy } from '@angular/core';
// import { Subscription } from 'rxjs';

// import { Analytics } from '../../../core/services/analytics';
// import { Sites } from '../../../core/services/sites';
// import { OccupancyChartComponent } from '../components/occupancy-chart/occupancy-chart';
// import { DemographicsChartComponent } from
//   '../components/demographics-chart/demographics-chart';
//   import { AlertsPanel } from '../components/alerts-panel/alerts-panel';
//   import { SocketService } from '../../../core/services/socket';
  

// @Component({
//   selector: 'app-overview',
//   standalone: true,
//   imports: [OccupancyChartComponent, DemographicsChartComponent, AlertsPanel],
//   templateUrl: './overview.html',
//   styleUrl: './overview.scss'
// })
// export class Overview implements OnInit, OnDestroy {

//   occupancyData: any[] = [];
//   occupancyLoading = false;
//   occupancyError = '';

//   demographicsData: any[] = [];
// demographicsLoading = false;
// demographicsError = '';

// entryExitRecords: any[] = [];
// entryExitLoading = false;
// entryExitError = '';

//   private siteSubscription?: Subscription;
//   private occupancySubscription?: Subscription;

//   metrics = [
//     {
//       title: 'Total Footfall',
//       value: '—',
//       subtitle: 'Visitors recorded',
//       icon: '↗'
//     },
//     {
//       title: 'Current Occupancy',
//       value: '—',
//       subtitle: 'People currently present',
//       icon: '♙'
//     },
//     {
//       title: 'Average Dwell Time',
//       value: '—',
//       subtitle: 'Average visit duration',
//       icon: '◷'
//     },
//     {
//       title: 'Entry / Exit',
//       value: '—',
//       subtitle: 'Total movement',
//       icon: '⇄'
//     }
//   ];

//   constructor(
//     private analyticsService: Analytics,
//     private sitesService: Sites,
//     private socketService: SocketService
//   ) {}

//   // ngOnInit(): void {
//   //   this.socketService.connect();
//   //   this.siteSubscription =
//   //     this.sitesService.selectedSite$.subscribe(site => {

//   //       if (site) {
//   //         this.loadOccupancy(site.siteId);
//   //         this.loadFootfall(site.siteId);
//   //         this.loadDwell(site.siteId);
//   //         this.loadDemographics(site.siteId);
//   //         this.loadEntryExit(site.siteId);
//   //       }

//   //     });
      
//   // }

//   ngOnInit(): void {

//   // Connect Socket.IO
//   this.socketService.connect();

//   // Listen for live occupancy
//   this.occupancySubscription =
//     this.socketService.occupancyUpdates.subscribe(data => {

//       // Only update currently selected site
//       const selectedSite = this.sitesService.getSelectedSite();

//       if (!selectedSite || data.siteId !== selectedSite.siteId) {
//         return;
//       }

//       this.metrics[1].value = String(data.siteOccupancy ?? 0);

//     });

//   // Existing site subscription
//   this.siteSubscription = this.sitesService.selectedSite$.subscribe(site => {
//     if (site) {
//       this.metrics[1].value = '—';

//       this.loadOccupancy(site.siteId);
//       this.loadFootfall(site.siteId);
//       this.loadDwell(site.siteId);
//       this.loadDemographics(site.siteId);
//       this.loadEntryExit(site.siteId);
//     }
//   });
// }

//   private getTimeRange() {
//     const now = Math.floor(Date.now() / 1000);

//     return {
//       fromUtc: now - 86400,
//       toUtc: now
//     };
//   }

//   loadOccupancy(siteId: string): void {

//     this.occupancyLoading = true;
//     this.occupancyError = '';
//     this.occupancyData = [];

//     const payload = {
//       siteId,
//       ...this.getTimeRange()
//     };

//     this.analyticsService.getOccupancy(payload).subscribe({
//       next: response => {
//         console.log('Occupancy API Response:', response);

//         this.occupancyData = response.buckets ?? [];
//         this.occupancyLoading = false;
//       },
//       error: error => {
//         console.error('Occupancy API Error:', error);

//         this.occupancyError = 'Unable to load occupancy data.';
//         this.occupancyLoading = false;
//       }
//     });
//   }

//   loadFootfall(siteId: string): void {

//     const payload = {
//       siteId,
//       ...this.getTimeRange(),
//       footfall: 0
//     };

//     this.analyticsService.getFootfall(payload).subscribe({
//       next: response => {
//         console.log('Footfall API Response:', response);

//         this.metrics[0].value = String(response.footfall ?? 0);
//       },
//       error: error => {
//         console.error('Footfall API Error:', error);
//         this.metrics[0].value = '—';
//       }
//     });
//   }

//   loadDwell(siteId: string): void {

//     const payload = {
//       siteId,
//       ...this.getTimeRange()
//     };

//     this.analyticsService.getDwell(payload).subscribe({
//       next: response => {
//         console.log('Dwell API Response:', response);

//         this.metrics[2].value =
//           `${response.avgDwellMinutes ?? 0} min`;
//       },
//       error: error => {
//         console.error('Dwell API Error:', error);
//         this.metrics[2].value = '—';
//       }
//     });
//   }

//   // ngOnDestroy(): void {
//   //   this.siteSubscription?.unsubscribe();
//   // }

//   loadDemographics(siteId: string): void {

//   this.demographicsLoading = true;
//   this.demographicsError = '';
//   this.demographicsData = [];

//   const payload = {
//     siteId,
//     fromUtc: Math.floor(Date.now() / 1000) - 86400,
//     toUtc: Math.floor(Date.now() / 1000)
//   };

//   this.analyticsService.getDemographics(payload).subscribe({

//     next: response => {
//       console.log('Demographics API Response:', response);

//       this.demographicsData = response.buckets ?? [];
//       this.demographicsLoading = false;
//     },

//     error: error => {
//       console.error('Demographics API Error:', error);

//       this.demographicsError = 'Unable to load demographics data.';
//       this.demographicsLoading = false;
//     }

//   });
// }

// loadEntryExit(siteId: string): void {
//   this.entryExitLoading = true;
//   this.entryExitError = '';

//   const payload = {
//     siteId,
//     ...this.getTimeRange(),
//     pageSize: 50,
//     pageNumber: 1
//   };

//   this.analyticsService.getEntryExit(payload).subscribe({
//     next: response => {
//       console.log('Entry Exit API Response:', response);

//       this.entryExitRecords = response.records ?? [];
//       this.entryExitLoading = false;
//     },
//     error: error => {
//       console.error('Entry Exit API Error:', error);

//       this.entryExitError = 'Unable to load entry/exit records.';
//       this.entryExitLoading = false;
//     }
//   });
// }
// ngOnDestroy(): void {
//   this.siteSubscription?.unsubscribe();
//   this.socketService.disconnect();
//    this.socketService.disconnect();
// }
// }

// import { Component, OnInit, OnDestroy } from '@angular/core';
// // import { Subscription } from 'rxjs';

// import { Analytics } from '../../../core/services/analytics';
// import { Sites } from '../../../core/services/sites';
// import { SocketService } from '../../../core/services/socket';

// import { OccupancyChartComponent } from '../components/occupancy-chart/occupancy-chart';
// import { DemographicsChartComponent } from '../components/demographics-chart/demographics-chart';
// import { AlertsPanel } from '../components/alerts-panel/alerts-panel';
// import { Subscription, finalize } from 'rxjs';

// @Component({
//   selector: 'app-overview',
//   standalone: true,
//   imports: [
//     OccupancyChartComponent,
//     DemographicsChartComponent,
//     AlertsPanel
//   ],
//   templateUrl: './overview.html',
//   styleUrl: './overview.scss'
// })
// export class Overview implements OnInit, OnDestroy {

//   occupancyData: any[] = [];
//   occupancyLoading = false;
//   occupancyError = '';

//   demographicsData: any[] = [];
//   demographicsLoading = false;
//   demographicsError = '';

//   entryExitRecords: any[] = [];
//   entryExitLoading = false;
//   entryExitError = '';
//   alerts: any[] = [];

// private alertSubscription?: Subscription;

//   private siteSubscription?: Subscription;
//   private occupancySubscription?: Subscription;

//   metrics = [
//     {
//       title: 'Total Footfall',
//       value: '—',
//       subtitle: 'Visitors recorded',
//       icon: '↗'
//     },
//     {
//       title: 'Current Occupancy',
//       value: '—',
//       subtitle: 'People currently present',
//       icon: '♙'
//     },
//     {
//       title: 'Average Dwell Time',
//       value: '—',
//       subtitle: 'Average visit duration',
//       icon: '◷'
//     },
//     {
//       title: 'Entry / Exit',
//       value: '—',
//       subtitle: 'Total movement',
//       icon: '⇄'
//     }
//   ];

//   constructor(
//     private analyticsService: Analytics,
//     private sitesService: Sites,
//     private socketService: SocketService
//   ) {}

//   ngOnInit(): void {

//     // Connect Socket.IO
//     this.socketService.connect();

//     // Subscribe to live occupancy updates
//     this.occupancySubscription =
//       this.socketService.occupancyUpdates.subscribe(data => {

//         const selectedSite = this.sitesService.getSelectedSite();

//         if (!selectedSite || data.siteId !== selectedSite.siteId) {
//           return;
//         }

//         this.metrics[1].value = String(data.siteOccupancy ?? 0);
//       });

//     // Subscribe to real-time crowd alerts
// this.alertSubscription =
//   this.socketService.alertUpdates.subscribe(data => {

//     const selectedSite = this.sitesService.getSelectedSite();

//     // Ignore events from other sites
//     if (!selectedSite || data.siteId !== selectedSite.siteId) {
//       return;
//     }

//     const direction = String(data.direction || '').toLowerCase();

//     const alert = {
//       id: data.eventId,
//       title: direction === 'entry'
//         ? 'Visitor Entry'
//         : direction === 'exit'
//           ? 'Visitor Exit'
//           : 'Crowd Activity',

//       message: `${data.personName || 'Unknown visitor'} ${
//         direction === 'entry' ? 'entered' :
//         direction === 'exit' ? 'exited' : 'activity detected'
//       }`,

//       zoneName: data.zoneName || data.zoneId || 'Zone',
//       severity: data.severity || 'info'
//     };

//     // Keep latest 10 alerts and prevent duplicates
//     this.alerts = [
//       alert,
//       ...this.alerts.filter(item => item.id !== alert.id)
//     ].slice(0, 10);

//   });
//       // Subscribe to selected site changes
//     this.siteSubscription =
//       this.sitesService.selectedSite$.subscribe(site => {

//         if (site) {

//           this.metrics[1].value = '—';

//           this.loadOccupancy(site.siteId);
//           this.loadFootfall(site.siteId);
//           this.loadDwell(site.siteId);
//           this.loadDemographics(site.siteId);
//           this.loadEntryExit(site.siteId);

//         }
//       });
//   }

//   private getTimeRange() {
//     const now = Math.floor(Date.now() / 1000);

//     return {
//       fromUtc: now - 86400,
//       toUtc: now
//     };
//   }

//   loadOccupancy(siteId: string): void {

//     this.occupancyLoading = true;
//     this.occupancyError = '';
//     this.occupancyData = [];

//     const payload = {
//       siteId,
//       ...this.getTimeRange()
//     };

//     this.analyticsService.getOccupancy(payload).subscribe({

//       next: response => {
//         console.log('Occupancy API Response:', response);

//         this.occupancyData = response.buckets ?? [];
//         this.occupancyLoading = false;
//       },

//       error: error => {
//         console.error('Occupancy API Error:', error);

//         this.occupancyError = 'Unable to load occupancy data.';
//         this.occupancyLoading = false;
//       }

//     });
//   }

//   loadFootfall(siteId: string): void {

//     const payload = {
//       siteId,
//       ...this.getTimeRange(),
//       footfall: 0
//     };

//     this.analyticsService.getFootfall(payload).subscribe({

//       next: response => {
//         console.log('Footfall API Response:', response);

//         this.metrics[0].value = String(response.footfall ?? 0);
//       },

//       error: error => {
//         console.error('Footfall API Error:', error);
//         this.metrics[0].value = '—';
//       }

//     });
//   }

//   loadDwell(siteId: string): void {

//     const payload = {
//       siteId,
//       ...this.getTimeRange()
//     };

//     this.analyticsService.getDwell(payload).subscribe({

//       next: response => {
//         console.log('Dwell API Response:', response);

//         this.metrics[2].value =
//           `${response.avgDwellMinutes ?? 0} min`;
//       },

//       error: error => {
//         console.error('Dwell API Error:', error);
//         this.metrics[2].value = '—';
//       }

//     });
//   }

//   loadDemographics(siteId: string): void {

//     this.demographicsLoading = true;
//     this.demographicsError = '';
//     this.demographicsData = [];

//     const payload = {
//       siteId,
//       ...this.getTimeRange()
//     };

//     this.analyticsService.getDemographics(payload).subscribe({

//       next: response => {
//         console.log('Demographics API Response:', response);

//         this.demographicsData = response.buckets ?? [];
//         this.demographicsLoading = false;
//       },

//       error: error => {
//         console.error('Demographics API Error:', error);

//         this.demographicsError = 'Unable to load demographics data.';
//         this.demographicsLoading = false;
//       }

//     });
//   }

//   loadEntryExit(siteId: string): void {

//     this.entryExitLoading = true;
//     this.entryExitError = '';

//     const payload = {
//       siteId,
//       ...this.getTimeRange(),
//       pageSize: 50,
//       pageNumber: 1
//     };

//     this.analyticsService.getEntryExit(payload).subscribe({

//       next: response => {
//         console.log('Entry Exit API Response:', response);

//         this.entryExitRecords = response.records ?? [];
//         this.entryExitLoading = false;
//       },

//       error: error => {
//         console.error('Entry Exit API Error:', error);

//         this.entryExitError = 'Unable to load entry/exit records.';
//         this.entryExitLoading = false;
//       }

//     });
//   }

//   ngOnDestroy(): void {

//     this.siteSubscription?.unsubscribe();
//     this.occupancySubscription?.unsubscribe();
//  this.alertSubscription?.unsubscribe();
//     this.socketService.disconnect();
//   }
// }

import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Subscription, finalize } from 'rxjs';

import { Analytics } from '../../../core/services/analytics';
import { Sites } from '../../../core/services/sites';
import { SocketService } from '../../../core/services/socket';

import { OccupancyChartComponent } from '../components/occupancy-chart/occupancy-chart';
import { DemographicsChartComponent } from '../components/demographics-chart/demographics-chart';
import { AlertsPanel } from '../components/alerts-panel/alerts-panel';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [
    OccupancyChartComponent,
    DemographicsChartComponent,
    AlertsPanel
  ],
  templateUrl: './overview.html',
  styleUrl: './overview.scss'
})
export class Overview implements OnInit, OnDestroy {

  occupancyData: any[] = [];
  occupancyLoading = false;
  occupancyError = '';

  demographicsData: any[] = [];
  demographicsLoading = false;
  demographicsError = '';

  entryExitRecords: any[] = [];
  entryExitLoading = false;
  entryExitError = '';

  alerts: any[] = [];

  private siteSubscription?: Subscription;
  private occupancySubscription?: Subscription;
  private alertSubscription?: Subscription;

  metrics = [
    {
      title: 'Total Footfall',
      value: '—',
      subtitle: 'Visitors recorded',
      icon: '↗'
    },
    {
      title: 'Current Occupancy',
      value: '—',
      subtitle: 'People currently present',
      icon: '♙'
    },
    {
      title: 'Average Dwell Time',
      value: '—',
      subtitle: 'Average visit duration',
      icon: '◷'
    },
    {
      title: 'Entry / Exit',
      value: '—',
      subtitle: 'Visitor records',
      icon: '⇄'
    }
  ];

  constructor(
    private analyticsService: Analytics,
    private sitesService: Sites,
    private socketService: SocketService,
      private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.socketService.connect();

    // Live occupancy updates
    this.occupancySubscription =
      this.socketService.occupancyUpdates.subscribe(data => {

        const selectedSite = this.sitesService.getSelectedSite();

        if (!selectedSite || data.siteId !== selectedSite.siteId) {
          return;
        }

        this.metrics[1].value =
          String(data.siteOccupancy ?? 0);
      });

    // Live crowd alerts
    this.alertSubscription =
      this.socketService.alertUpdates.subscribe(data => {

        const selectedSite = this.sitesService.getSelectedSite();

        if (!selectedSite || data.siteId !== selectedSite.siteId) {
          return;
        }

        const direction =
          String(data.direction || '').toLowerCase();

        const alert = {
          id: data.eventId,
          title: direction === 'entry'
            ? 'Visitor Entry'
            : direction === 'exit'
              ? 'Visitor Exit'
              : 'Crowd Activity',

          message: `${data.personName || 'Unknown visitor'} ${
            direction === 'entry'
              ? 'entered'
              : direction === 'exit'
                ? 'exited'
                : 'activity detected'
          }`,

          zoneName: data.zoneName || data.zoneId || 'Zone',
          severity: data.severity || 'info'
        };

        this.alerts = [
          alert,
          ...this.alerts.filter(item => item.id !== alert.id)
        ].slice(0, 10);

      });

    // Selected site changes
    this.siteSubscription =
      this.sitesService.selectedSite$.subscribe(site => {

        if (!site) {
          return;
        }
        console.log('OVERVIEW SELECTED SITE:', site);

        // Reset previous site's data
        this.alerts = [];

        this.metrics.forEach(metric => {
          metric.value = '—';
        });

        this.occupancyData = [];
        this.demographicsData = [];
        this.entryExitRecords = [];

        this.loadOccupancy(site.siteId);
        this.loadFootfall(site.siteId);
        this.loadDwell(site.siteId);
        this.loadDemographics(site.siteId);
        this.loadEntryExit(site.siteId);

      });
  }

  private getTimeRange() {
    const now = Math.floor(Date.now() / 1000);

    return {
      fromUtc: now - 86400,
      toUtc: now
    };
  }

  // loadOccupancy(siteId: string): void {

  //   console.log('OCCUPANCY API CALLED:', siteId);

  //   this.occupancyLoading = true;
  //   this.occupancyError = '';
  //   this.occupancyData = [];

  //   const payload = {
  //     siteId,
  //     ...this.getTimeRange()
  //   };

  //   this.analyticsService.getOccupancy(payload)
  //     .pipe(
  //       finalize(() => {
  //         this.occupancyLoading = false;
  //       })
  //     )
  //     .subscribe({

  //       next: response => {
  //         console.log('Occupancy API Response:', response);
  //         this.occupancyData = response.buckets ?? [];
  //       },

  //       error: error => {
  //         console.error('Occupancy API Error:', error);
  //         this.occupancyError = 'Unable to load occupancy data.';
  //       }

  //     });
  // }

  loadOccupancy(siteId: string): void {
  this.occupancyLoading = true;
  this.occupancyError = '';
  this.occupancyData = [];

  const payload = {
    siteId,
    ...this.getTimeRange()
  };

  this.analyticsService.getOccupancy(payload)
    .pipe(
      finalize(() => {
        this.occupancyLoading = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({
      next: response => {
        console.log('Occupancy API Response:', response);

        this.occupancyData = response?.buckets ?? [];
        this.cdr.detectChanges();
      },
      error: error => {
        console.error('Occupancy API Error:', error);
        this.occupancyError = 'Unable to load occupancy data.';
        this.cdr.detectChanges();
      }
    });
}

  loadFootfall(siteId: string): void {

    const payload = {
      siteId,
      ...this.getTimeRange(),
      footfall: 0
    };

    this.analyticsService.getFootfall(payload).subscribe({

      next: response => {
        console.log('Footfall API Response:', response);
        this.metrics[0].value =
          String(response.footfall ?? 0);
      },

      error: error => {
        console.error('Footfall API Error:', error);
        this.metrics[0].value = '—';
      }

    });
  }

  loadDwell(siteId: string): void {

    const payload = {
      siteId,
      ...this.getTimeRange()
    };

    this.analyticsService.getDwell(payload).subscribe({

      next: response => {
        console.log('Dwell API Response:', response);

        this.metrics[2].value =
          `${response.avgDwellMinutes ?? 0} min`;
      },

      error: error => {
        console.error('Dwell API Error:', error);
        this.metrics[2].value = '—';
      }

    });
  }

  // loadDemographics(siteId: string): void {

  //   this.demographicsLoading = true;
  //   this.demographicsError = '';
  //   this.demographicsData = [];

  //   const payload = {
  //     siteId,
  //     ...this.getTimeRange()
  //   };

  //   this.analyticsService.getDemographics(payload)
  //     .pipe(
  //       finalize(() => {
  //         this.demographicsLoading = false;
  //       })
  //     )
  //     .subscribe({

  //       next: response => {
  //         console.log('Demographics API Response:', response);
  //         this.demographicsData = response.buckets ?? [];
  //       },

  //       error: error => {
  //         console.error('Demographics API Error:', error);
  //         this.demographicsError =
  //           'Unable to load demographics data.';
  //       }

  //     });
  // }

  loadDemographics(siteId: string): void {
  this.demographicsLoading = true;
  this.demographicsError = '';
  this.demographicsData = [];

  const payload = {
    siteId,
    ...this.getTimeRange()
  };

  this.analyticsService.getDemographics(payload)
    .pipe(
      finalize(() => {
        this.demographicsLoading = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({
      next: response => {
        console.log('Demographics API Response:', response);

        this.demographicsData = response?.buckets ?? [];
        this.cdr.detectChanges();
      },
      error: error => {
        console.error('Demographics API Error:', error);
        this.demographicsError = 'Unable to load demographics data.';
        this.cdr.detectChanges();
      }
    });
}

  loadEntryExit(siteId: string): void {

    this.entryExitLoading = true;
    this.entryExitError = '';
    this.entryExitRecords = [];

    console.log('DEMOGRAPHICS API CALLED:', siteId);
console.log('ENTRY EXIT API CALLED:', siteId);

    const payload = {
      siteId,
      ...this.getTimeRange(),
      pageSize: 50,
      pageNumber: 1
    };

    this.analyticsService.getEntryExit(payload)
      .pipe(
        finalize(() => {
          this.entryExitLoading = false;
        })
      )
      .subscribe({

        next: response => {
          console.log('Entry Exit API Response:', response);

          this.entryExitRecords = response.records ?? [];

          this.metrics[3].value =
            String(response.totalRecords ?? 0);
        },

        error: error => {
          console.error('Entry Exit API Error:', error);
          this.entryExitError =
            'Unable to load entry/exit records.';
          this.metrics[3].value = '—';
        }

      });
  }

  ngOnDestroy(): void {

    this.siteSubscription?.unsubscribe();
    this.occupancySubscription?.unsubscribe();
    this.alertSubscription?.unsubscribe();

    this.socketService.disconnect();
  }

  
}
