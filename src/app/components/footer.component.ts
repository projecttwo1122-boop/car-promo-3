import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  socialLinks = [
    { name: 'Telegram', iconType: 'telegram', url: '#' },
    { name: 'WhatsApp', iconType: 'whatsapp', url: '#' },
    { name: 'Instagram', iconType: 'instagram', url: '#' }
  ];
}
