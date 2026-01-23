import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-why-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-us.component.html',
  styleUrls: ['./why-us.component.scss']
})
export class WhyUsComponent {
  manifesto = [
    'Мы не торгуем — мы находим',
    'Каждый автомобиль проходит 150+ проверок',
    'Честность важнее прибыли',
    'Ваше время — наш приоритет',
    '100% гарантия юридической чистоты'
  ];
}







