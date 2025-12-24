import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Car } from '../services/api.service';

@Component({
  selector: 'app-cars-showcase',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cars-showcase.component.html',
  styleUrls: ['./cars-showcase.component.scss']
})
export class CarsShowcaseComponent implements OnInit {
  private readonly api = inject(ApiService);
  
  cars: Car[] = [];
  loading = true;

  ngOnInit() {
    this.loadCars();
  }

  private loadCars() {
    this.api.getCars({ limit: 6 }).subscribe({
      next: (cars) => {
        this.cars = cars;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  getCarImage(car: Car): string {
    if (car.images && car.images.length > 0) {
      return this.api.getImageUrl(car.images[0], car.id);
    }
    return '/placeholder-car.jpg';
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('ru-RU').format(price);
  }

  formatMileage(mileage: number): string {
    return new Intl.NumberFormat('ru-RU').format(mileage);
  }

  scrollToForm(carId?: number) {
    const form = document.getElementById('lead-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  }
}



