import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DittofeedService } from '../services/dittofeed.service';

interface ServiceItem {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-cars-showcase',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cars-showcase.component.html',
  styleUrls: ['./cars-showcase.component.scss']
})
export class CarsShowcaseComponent {
  private dittofeedService = inject(DittofeedService);

  services: ServiceItem[] = [
    {
      icon: 'public',
      title: 'Авто из Европы',
      description: 'BMW, Mercedes, Audi напрямую с европейских аукционов без посредников'
    },
    {
      icon: 'directions_boat',
      title: 'Авто из Кореи',
      description: 'Hyundai, Kia, Genesis — свежие автомобили с минимальным пробегом'
    },
    {
      icon: 'local_shipping',
      title: 'Авто из Японии',
      description: 'Toyota, Lexus, Honda — правый руль и классические JDM'
    },
    {
      icon: 'gavel',
      title: 'Растаможка',
      description: 'Полное оформление документов, СБКТС, ЭПТС под ключ'
    },
    {
      icon: 'verified_user',
      title: 'Проверка авто',
      description: 'Независимая экспертиза перед покупкой в любой точке мира'
    },
    {
      icon: 'support_agent',
      title: 'Сопровождение',
      description: 'Персональный менеджер на всех этапах — от выбора до регистрации'
    }
  ];

  scrollToForm() {
    this.dittofeedService.track('cta_button_clicked', {
      buttonName: 'Подобрать автомобиль',
      location: 'services_section',
      action: 'scroll_to_form'
    });

    const form = document.getElementById('lead-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  }
}







