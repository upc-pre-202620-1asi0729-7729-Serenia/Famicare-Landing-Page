import { Component, computed, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-demo-video-section',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './demo-video-section.component.html',
  styleUrls: ['./demo-video-section.component.css'],
})
export class DemoVideoSectionComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly youtubeVideoId = 'LJNJ9iAEOSk';

  readonly safeVideoUrl = computed<SafeResourceUrl | null>(() => {
    const id = this.youtubeVideoId.trim();
    if (!id) return null;
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${id}?rel=0`,
    );
  });
}
