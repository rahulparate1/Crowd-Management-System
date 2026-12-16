
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { Auth } from '../../../core/services/auth';
import { Sites } from '../../../core/services/sites';
import { SocketService } from '../../../core/services/socket';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar {

  constructor(
    private authService: Auth,
    private sitesService: Sites,
    private router: Router,
      private socketService: SocketService,
  ) {}

  logout(): void {

  // Disconnect live socket
  this.socketService.disconnect();

  // Clear selected site
  this.sitesService.clearSelectedSite();

  // Remove authentication token
  this.authService.logout();

  // Navigate to login
  this.router.navigate(['/login']);
}
}
