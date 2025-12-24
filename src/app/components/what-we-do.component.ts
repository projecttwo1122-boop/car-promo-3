import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-what-we-do',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './what-we-do.component.html',
  styleUrls: ['./what-we-do.component.scss']
})
export class WhatWeDoComponent {
  features = [
    {
      number: '01',
      title: 'Полная диагностика',
      description: 'Проверяем каждый автомобиль по 150+ параметрам технического состояния',
      iconType: 'search',
      gradient: 'cyan'
    },
    {
      number: '02',
      title: 'Юридическая чистота',
      description: 'Гарантируем отсутствие обременений, залогов и ограничений',
      iconType: 'shield',
      gradient: 'magenta'
    },
    {
      number: '03',
      title: 'Честная история',
      description: 'Раскрываем полную историю автомобиля: ДТП, ремонты, пробег',
      iconType: 'document',
      gradient: 'lime'
    }
  ];
}
