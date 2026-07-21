import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  services = [
    { name: 'Cleaning', icon: '🧹', description: 'Professional home cleaning' },
    { name: 'Plumber', icon: '🔧', description: 'Plumbing repairs & installation' },
    { name: 'Electrician', icon: '⚡', description: 'Electrical work & repairs' },
    { name: 'Carpenter', icon: '🔨', description: 'Furniture & woodwork' },
    { name: 'Home Chef', icon: '👨‍🍳', description: 'Professional cooking service' },
    { name: 'Babysitter', icon: '👶', description: 'Childcare services' }
  ];

  popularServices = [
    { name: 'House Cleaning', icon: '🏠', description: 'Deep cleaning service', price: '₹500', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400' },
    { name: 'AC Repair', icon: '❄️', description: 'AC installation & repair', price: '₹800', image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=400' },
    { name: 'Plumbing', icon: '🔧', description: 'Emergency plumbing', price: '₹400', image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400' },
    { name: 'Electrical Work', icon: '⚡', description: 'Wiring & fixtures', price: '₹600', image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400' },
    { name: 'Painting', icon: '🎨', description: 'Interior & exterior', price: '₹1200', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400' },
    { name: 'General Pest Control', icon: '🐛', description: 'Complete pest solution', price: '₹700', image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=400' }
  ];

  testimonials = [
    { name: 'Sarah Johnson', review: 'Quick service & polite staff', service: 'House Cleaning', avatar: '👩🏻' },
    { name: 'Mike Chen', review: 'Professional work, highly recommended!', service: 'Plumbing', avatar: '👨🏽' },
    { name: 'Emma Davis', review: 'Excellent quality and on-time delivery', service: 'Electrical Work', avatar: '👩🏼' }
  ];

  homeTips = [
    'Clean kitchen chimney once a month to prevent grease buildup',
    'Check water leaks regularly to save on bills',
    'Service your AC before summer for optimal cooling',
    'Deep clean carpets every 6 months for better air quality',
    'Test smoke detectors monthly for safety',
    'Clean refrigerator coils twice a year for efficiency',
    'Inspect electrical outlets for loose connections',
    'Drain water heater annually to remove sediment'
  ];

  dailyTip = '';
  currentSlide = 0;
  sliderPosition = 50;
  isDragging = false;

  constructor(private router: Router) {}

  ngOnInit() {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    this.dailyTip = this.homeTips[dayOfYear % this.homeTips.length];
  }

  bookService() {
    this.router.navigate(['/booking']);
  }

  startDrag(event: any) {
    this.isDragging = true;
    event.preventDefault();
    
    const moveHandler = (e: any) => {
      if (this.isDragging) {
        this.updateSliderPosition(e);
      }
    };

    const endHandler = () => {
      this.isDragging = false;
      document.removeEventListener('mousemove', moveHandler);
      document.removeEventListener('mouseup', endHandler);
      document.removeEventListener('touchmove', moveHandler);
      document.removeEventListener('touchend', endHandler);
    };

    document.addEventListener('mousemove', moveHandler);
    document.addEventListener('mouseup', endHandler);
    document.addEventListener('touchmove', moveHandler);
    document.addEventListener('touchend', endHandler);
  }

  updateSliderPosition(event: any) {
    const container = document.querySelector('.comparison-wrapper') as HTMLElement;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = event.type.includes('touch') ? event.touches[0].clientX : event.clientX;
    const position = ((x - rect.left) / rect.width) * 100;

    this.sliderPosition = Math.max(0, Math.min(100, position));
  }

  slideLeft() {
    if (this.currentSlide > 0) {
      this.currentSlide--;
      this.updateSlider();
    }
  }

  slideRight() {
    if (this.currentSlide < this.popularServices.length - 3) {
      this.currentSlide++;
      this.updateSlider();
    }
  }

  updateSlider() {
    const track = document.querySelector('.slider-track') as HTMLElement;
    if (track) {
      track.style.transform = `translateX(-${this.currentSlide * 320}px)`;
    }
  }
}