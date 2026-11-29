import { Component, HostListener, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../icon/icon.component';

export interface AppScreenshot {
  index: number;
  routeLabel: string;
  imageUrl: string;
}

@Component({
  selector: 'app-gallery-section',
  standalone: true,
  imports: [TranslatePipe, IconComponent],
  templateUrl: './gallery-section.component.html',
  styleUrls: ['./gallery-section.component.css'],
})
export class GallerySectionComponent {
  readonly screenshots: AppScreenshot[] = [
    {
      index: 0,
      routeLabel: 'famicare.app/dashboard',
      imageUrl: 'assets/screenshots/dashboard.png',
    },
    {
      index: 1,
      routeLabel: 'famicare.app/safe-zones',
      imageUrl: 'assets/screenshots/safe-zones.png',
    },
    { index: 2, routeLabel: 'famicare.app/alerts', imageUrl: 'assets/screenshots/alerts.png' },
    { index: 3, routeLabel: 'famicare.app/network', imageUrl: 'assets/screenshots/network.png' },
  ];

  selectedShot = signal<AppScreenshot | null>(null);

  openShot(shot: AppScreenshot): void {
    if (!shot.imageUrl) return;
    this.selectedShot.set(shot);
  }

  closeShot(): void {
    this.selectedShot.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeShot();
  }
}
