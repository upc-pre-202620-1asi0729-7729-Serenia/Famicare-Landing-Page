import { Component } from '@angular/core';
import { SiteHeaderComponent } from '../site-header/site-header.component';
import { HeroSectionComponent } from '../hero-section/hero-section.component';
import { HighlightsSectionComponent } from '../highlights-section/highlights-section.component';
import { FeaturesSectionComponent } from '../features-section/features-section.component';
import { HowItWorksSectionComponent } from '../how-it-works-section/how-it-works-section.component';
import { ClientFeaturesSectionComponent } from '../client-features-section/client-features-section.component';
import { GallerySectionComponent } from '../gallery-section/gallery-section.component';
import { DemoVideoSectionComponent } from '../demo-video-section/demo-video-section.component';
import { PricingSectionComponent } from '../pricing-section/pricing-section.component';
import { AboutTeamSectionComponent } from '../about-team-section/about-team-section.component';
import { TeamSectionComponent } from '../team-section/team-section.component';
import { OpensourceSectionComponent } from '../opensource-section/opensource-section.component';
import { FooterSection } from '../footer-section/footer-section.component';

@Component({
  selector: 'app-layout',
  imports: [
    SiteHeaderComponent,
    HeroSectionComponent,
    HighlightsSectionComponent,
    FeaturesSectionComponent,
    HowItWorksSectionComponent,
    ClientFeaturesSectionComponent,
    GallerySectionComponent,
    DemoVideoSectionComponent,
    PricingSectionComponent,
    AboutTeamSectionComponent,
    TeamSectionComponent,
    OpensourceSectionComponent,
    FooterSection,
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {}
