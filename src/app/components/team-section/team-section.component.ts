import { Component, computed, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TranslatePipe } from '@ngx-translate/core';

export interface TeamMember {
  name: string;
  role?: string;
  photoUrl?: string;
}

@Component({
  selector: 'app-team-section',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './team-section.component.html',
  styleUrls: ['./team-section.component.css'],
})
export class TeamSectionComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly members: TeamMember[] = [
    {
      name: 'Estupiñan Olortegui, Juan Sebastian',
      role: 'Developer',
      photoUrl: 'assets/team/Juan.jpg',
    },
    {
      name: 'Atoche Gonzales, Nicolas Fernando',
      role: 'Developer',
      photoUrl: 'assets/team/nicolas.png',
    },
    {
      name: 'Yauri Barrios, Antony David',
      role: 'Developer',
      photoUrl: 'assets/team/Anthony.jpg',
    },
    {
      name: 'Arroyo Gonzales, Emily Juliette',
      role: 'Developer',
      photoUrl: 'assets/team/Emily.png',
    },
    {
      name: 'Razuri Ucañan, Piero Alejandro',
      role: 'Developer',
      photoUrl: 'assets/team/Piero.jpeg',
    },
  ];

  readonly youtubeVideoId = 'WYesUGNsvC4';

  readonly safeVideoUrl = computed<SafeResourceUrl | null>(() => {
    const id = this.youtubeVideoId.trim();
    if (!id) return null;
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${id}?rel=0`,
    );
  });
}
