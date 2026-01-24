import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DittofeedService } from '../services/dittofeed.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  private dittofeedService = inject(DittofeedService);

  onLinkClick(linkType: string, linkName: string) {
    this.dittofeedService.track('footer_link_clicked', {
      linkType: linkType,
      linkName: linkName,
      source: 'car-promo-3'
    });
  }
}
