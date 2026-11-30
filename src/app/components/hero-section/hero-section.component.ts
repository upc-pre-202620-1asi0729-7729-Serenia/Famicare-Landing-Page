import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'hero-section',
  templateUrl: './hero-section.component.html',
  styleUrls: ['./hero-section.component.css'],
  imports: [TranslatePipe, IconComponent],
})
export class HeroSectionComponent {
  readonly appLoginUrl =
    'https://upc-pre-202620-1asi0729-7729-serenia.github.io/famicare-app-frontend/login';

  readonly heroImage =
    'https://images.unsplash.com/photo-1607288835534-9170f1302fe1?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200';

  checkKeys = [0, 1, 2].map((i) => `hero.checks.${i}`);
}
