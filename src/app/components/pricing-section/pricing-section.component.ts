import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../icon/icon.component';

interface PlanCard {
  key: 'free' | 'plus' | 'premium';
  featured: boolean;
  featureIndices: number[];
}

@Component({
  selector: 'app-pricing-section',
  standalone: true,
  imports: [TranslatePipe, IconComponent],
  templateUrl: './pricing-section.component.html',
  styleUrls: ['./pricing-section.component.css'],
})
export class PricingSectionComponent {
  readonly appLoginUrl =
    'https://upc-pre-202620-1asi0729-7729-serenia.github.io/famicare-app-frontend/login';

  readonly plans: PlanCard[] = [
    {
      key: 'free',
      featured: false,
      featureIndices: [0, 1, 2],
    },
    {
      key: 'plus',
      featured: true,
      featureIndices: [0, 1, 2],
    },
    {
      key: 'premium',
      featured: false,
      featureIndices: [0, 1, 2],
    },
  ];
}
