import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-process',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './process.component.html',
  styleUrls: ['./process.component.scss']
})
export class ProcessComponent {
  steps = [
    {
      number: '01',
      title: 'Заявка',
      description: 'Оставляете заявку с пожеланиями по автомобилю',
      iconType: 'edit',
      duration: '5 мин'
    },
    {
      number: '02',
      title: 'Подбор',
      description: 'Находим лучшие варианты и проверяем каждый',
      iconType: 'search',
      duration: '2-3 дня'
    },
    {
      number: '03',
      title: 'Покупка',
      description: 'Оформляем сделку с полным сопровождением',
      iconType: 'check',
      duration: '1 день'
    }
  ];

  scrollToForm() {
    const form = document.getElementById('lead-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
