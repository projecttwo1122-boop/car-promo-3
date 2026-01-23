import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  bodyType: string;
  engineType: string;
  transmission: string;
  color: string;
  images?: CarImage[];
  description?: string;
}

export interface CarImage {
  id: number;
  path: string;
  filename: string;
}

export interface LeadData {
  name: string;
  phone: string;
  messenger?: string;
  budget?: string;
  comment?: string;
  carId?: number;
  captchaToken?: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly API_URL = environment.API_URL;

  getCars(params?: Record<string, string | number>): Observable<Car[]> {
    return this.http.get<Car[]>(`${this.API_URL}/cars`, { params });
  }

  getCar(id: number): Observable<Car> {
    return this.http.get<Car>(`${this.API_URL}/cars/car/${id}`);
  }

  submitLead(data: LeadData): Observable<unknown> {
    // Отправляем на публичный эндпоинт для создания лидов с сайта
    return this.http.post(`${this.API_URL}/leads/public`, {
      ...data,
      projectSource: 'car-promo-3',
    });
  }

  getImageUrl(image: CarImage | string, carId?: number): string {
    if (!image) {
      return '/placeholder-car.jpg';
    }

    if (typeof image === 'string') {
      const path = image.trim();
      if (!path) return '/placeholder-car.jpg';
      
      if (/^https?:\/\//i.test(path)) {
        return path;
      }
      
      if (path.startsWith('/cars/') || path.startsWith('cars/')) {
        const cleanPath = path.startsWith('/') ? path : `/${path}`;
        return `${this.API_URL}${cleanPath}`;
      }
      
      if (carId && !path.includes('/')) {
        const paddedCarId = String(carId).padStart(6, '0');
        return `${this.API_URL}/cars/${paddedCarId}/${path}`;
      }
      
      const normalizedPath = path.startsWith('/') ? path : `/${path}`;
      return `${this.API_URL}${normalizedPath}`;
    }

    const path = image.path || image.filename || '';
    if (!path) return '/placeholder-car.jpg';

    if (/^https?:\/\//i.test(path)) {
      return path;
    }

    if (path.startsWith('/cars/') || path.startsWith('cars/')) {
      const cleanPath = path.startsWith('/') ? path : `/${path}`;
      return `${this.API_URL}${cleanPath}`;
    }

    if (carId && !path.includes('/')) {
      const paddedCarId = String(carId).padStart(6, '0');
      return `${this.API_URL}/cars/${paddedCarId}/${path}`;
    }

    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${this.API_URL}${normalizedPath}`;
  }
}







