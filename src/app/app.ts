import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { DittofeedService } from './services/dittofeed.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet></router-outlet>',
  styles: []
})
export class App implements OnInit {
  private dittofeedService = inject(DittofeedService);
  private router = inject(Router);

  async ngOnInit(): Promise<void> {
    await this.dittofeedService.initialize();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const url = event.urlAfterRedirects || event.url;
        this.dittofeedService.track('page_viewed', {
          path: url,
          page: this.getPageName(url)
        });
      });
  }

  private getPageName(url: string): string {
    if (url === '/' || url === '') return 'home';
    if (url.includes('thank-you')) return 'thank-you';
    if (url.includes('privacy')) return 'privacy';
    if (url.includes('terms')) return 'terms';
    return 'unknown';
  }
}
