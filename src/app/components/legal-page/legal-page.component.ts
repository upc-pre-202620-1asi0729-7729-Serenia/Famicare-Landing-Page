import { Component, OnDestroy, effect, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { map, switchMap } from 'rxjs';
import { SiteHeaderComponent } from '../site-header/site-header.component';
import { FooterSection } from '../footer-section/footer-section.component';
import { IconComponent } from '../icon/icon.component';

export type LegalDocType = 'terms' | 'privacy';

export interface LegalSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

@Component({
  selector: 'app-legal-page',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    TranslatePipe,
    SiteHeaderComponent,
    FooterSection,
    IconComponent,
  ],
  templateUrl: './legal-page.component.html',
  styleUrls: ['./legal-page.component.css'],
})
export class LegalPageComponent implements OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly translate = inject(TranslateService);
  private readonly titleService = inject(Title);

  readonly contactEmail = 'contacto@serenia.pe';

  readonly page = toSignal(
    this.route.data.pipe(
      map((d) => (d['page'] === 'privacy' ? 'privacy' : 'terms') as LegalDocType),
    ),
    { initialValue: 'terms' as LegalDocType },
  );

  readonly sections = toSignal(
    toObservable(this.page).pipe(
      switchMap((p) => this.translate.stream(`legal.${p}.sections`)),
      map((res) => (Array.isArray(res) ? (res as LegalSection[]) : [])),
    ),
    { initialValue: [] as LegalSection[] },
  );

  private readonly pageTitle = toSignal(
    toObservable(this.page).pipe(
      switchMap((p) => this.translate.stream(`legal.${p}.metaTitle`)),
      map((res) => (typeof res === 'string' ? res : 'Famicare')),
    ),
    { initialValue: 'Famicare' },
  );

  constructor() {
    effect(() => {
      this.titleService.setTitle(this.pageTitle());
    });
  }

  ngOnDestroy(): void {
    this.titleService.setTitle('Famicare · Cerca de quienes amas, estés donde estés');
  }
}
