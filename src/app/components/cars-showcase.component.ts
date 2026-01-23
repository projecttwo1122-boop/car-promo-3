import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ProcessStep {
  number: string;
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
  processSteps: ProcessStep[] = [
    {
      number: '01',
      icon: 'assignment',
      title: 'Заявка',
      description: 'Вы оставляете заявку с пожеланиями по автомобилю и бюджету'
    },
    {
      number: '02',
      icon: 'search',
      title: 'Поиск',
      description: 'Мы подбираем варианты и проверяем историю каждого авто'
    },
    {
      number: '03',
      icon: 'build',
      title: 'Диагностика',
      description: 'Полная техническая проверка по 150+ пунктам'
    },
    {
      number: '04',
      icon: 'verified',
      title: 'Сделка',
      description: 'Сопровождаем на всех этапах до передачи ключей'
    }
  ];

  scrollToForm() {
    const form = document.getElementById('lead-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  }
}







