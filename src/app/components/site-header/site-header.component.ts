import { Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../icon/icon.component';
import { LanguageSwitcher } from '../language-switcher/language-switcher';

@Component({
  selector: 'site-header',
  standalone: true,
  imports: [RouterLink, LanguageSwitcher, TranslatePipe, IconComponent],
  templateUrl: './site-header.component.html',
  styleUrls: ['./site-header.component.css'],
})
export class SiteHeaderComponent {
  readonly appLoginUrl =
    'https://upc-pre-202620-1asi0729-7729-serenia.github.io/famicare-app-frontend/login';

  readonly navItems = [
    { labelKey: 'nav.howItWorks', fragment: 'como-funciona' },
    { labelKey: 'nav.benefits', fragment: 'beneficios' },
    { labelKey: 'nav.pricing', fragment: 'planes' },
    { labelKey: 'nav.about', fragment: 'nosotros' },
    { labelKey: 'nav.team', fragment: 'equipo' },
  ];

  menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (this.menuOpen()) this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }
}
