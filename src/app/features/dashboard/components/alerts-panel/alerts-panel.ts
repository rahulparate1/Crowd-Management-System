import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-alerts-panel',
  standalone: true,
  templateUrl: './alerts-panel.html',
  styleUrl: './alerts-panel.scss'
})
export class AlertsPanel {
  @Input() alerts: any[] = [];
}