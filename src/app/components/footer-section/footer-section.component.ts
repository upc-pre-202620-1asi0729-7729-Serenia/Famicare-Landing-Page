import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'footer-section',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TranslatePipe, IconComponent],
  templateUrl: './footer-section.component.html',
  styleUrls: ['./footer-section.component.css'],
})
export class FooterSection {
  year: number = new Date().getFullYear();

  links = [
    { labelKey: 'footer.links.benefits', fragment: 'beneficios' },
    { labelKey: 'footer.links.howItWorks', fragment: 'como-funciona' },
    { labelKey: 'footer.links.pricing', fragment: 'planes' },
    { labelKey: 'footer.links.about', fragment: 'nosotros' },
    { labelKey: 'footer.links.team', fragment: 'equipo' },
  ];
}
