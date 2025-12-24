import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-intro-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './intro-loader.component.html',
  styleUrls: ['./intro-loader.component.scss']
})
export class IntroLoaderComponent implements OnInit {
  @Output() complete = new EventEmitter<void>();
  
  letters = 'VELOCITY'.split('');
  progress = 0;
  isExiting = false;
  
  ngOnInit() {
    this.animateProgress();
  }
  
  private animateProgress() {
    const duration = 2200;
    const interval = 20;
    const increment = 100 / (duration / interval);
    
    const timer = setInterval(() => {
      this.progress = Math.min(this.progress + increment, 100);
      
      if (this.progress >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          this.isExiting = true;
          setTimeout(() => this.complete.emit(), 800);
        }, 300);
      }
    }, interval);
  }
}
