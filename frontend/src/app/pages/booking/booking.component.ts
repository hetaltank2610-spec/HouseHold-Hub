import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BookingService } from '../../services/booking.service';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent implements OnInit {
  name = '';
  mobile = '';
  category = '';
  serviceType = '';
  date = '';
  time = '';
  address = '';
  successMessage = '';
  errorMessage = '';

  categories: any[] = [];
  availableServices: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private bookingService: BookingService,
    private categoryService: CategoryService
  ) {}

  ngOnInit() {
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });

    this.route.queryParams.subscribe(params => {
      if (params['service']) {
        const service = params['service'];
        setTimeout(() => {
          const foundCategory = this.categories.find(cat => cat.services.includes(service));
          if (foundCategory) {
            this.category = foundCategory.name;
            this.availableServices = foundCategory.services;
            this.serviceType = service;
          }
        }, 500);
      }
    });

    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.querySelector('#date') as HTMLInputElement;
    if (dateInput) {
      dateInput.setAttribute('min', today);
    }
  }

  onCategoryChange() {
    const selectedCategory = this.categories.find(cat => cat.name === this.category);
    if (selectedCategory) {
      this.availableServices = selectedCategory.services;
      this.serviceType = '';
    } else {
      this.availableServices = [];
      this.serviceType = '';
    }
  }

  onSubmit() {
    if (!this.name || !this.mobile || !this.category || !this.serviceType || !this.date || !this.time || !this.address) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    const bookingData = {
      name: this.name,
      mobile: this.mobile,
      category: this.category,
      serviceType: this.serviceType,
      date: this.date,
      time: this.time,
      address: this.address
    };

    this.bookingService.createBooking(bookingData).subscribe({
      next: (response) => {
        this.successMessage = 'Booking confirmed! We will contact you soon.';
        this.errorMessage = '';
        setTimeout(() => this.resetForm(), 3000);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Booking failed. Please try again.';
        this.successMessage = '';
      }
    });
  }

  resetForm() {
    this.name = '';
    this.mobile = '';
    this.category = '';
    this.serviceType = '';
    this.date = '';
    this.time = '';
    this.address = '';
    this.availableServices = [];
    this.successMessage = '';
    this.errorMessage = '';
  }
}