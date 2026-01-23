import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IntroLoaderComponent } from '../components/intro-loader.component';
import { HeroSectionComponent } from '../components/hero-section.component';
import { WhatWeDoComponent } from '../components/what-we-do.component';
import { CarsShowcaseComponent } from '../components/cars-showcase.component';
import { WhyUsComponent } from '../components/why-us.component';
import { ProcessComponent } from '../components/process.component';
import { LeadFormComponent } from '../components/lead-form.component';
import { FooterComponent } from '../components/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    IntroLoaderComponent,
    HeroSectionComponent,
    WhatWeDoComponent,
    CarsShowcaseComponent,
    WhyUsComponent,
    ProcessComponent,
    LeadFormComponent,
    FooterComponent
  ],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage {
  showIntro = true;
  heroImage = '/hero-car.png';

  onIntroComplete() {
    this.showIntro = false;
  }
}







