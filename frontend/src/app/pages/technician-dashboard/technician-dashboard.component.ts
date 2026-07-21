import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-technician-dashboard',
  templateUrl: './technician-dashboard.component.html',
  styleUrls: ['./technician-dashboard.component.css']
})
export class TechnicianDashboardComponent implements OnInit {
  technician: any = null;
  activeTab: 'bookings' | 'services' | 'add-service' = 'bookings';
  
  // Mock bookings data
  bookings = [
    { id: 1, customerName: 'Rahul Sharma', service: 'House Cleaning', date: '2024-01-25', time: '10:00 AM', address: '123 MG Road, Bangalore', status: 'pending', price: '₹500' },
    { id: 2, customerName: 'Priya Patel', service: 'Deep Cleaning', date: '2024-01-26', time: '2:00 PM', address: '456 Park Street, Mumbai', status: 'pending', price: '₹800' },
    { id: 3, customerName: 'Amit Kumar', service: 'Kitchen Cleaning', date: '2024-01-24', time: '11:00 AM', address: '789 Lake View, Delhi', status: 'accepted', price: '₹300' },
    { id: 4, customerName: 'Sneha Reddy', service: 'Office Cleaning', date: '2024-01-23', time: '9:00 AM', address: '321 Tech Park, Hyderabad', status: 'completed', price: '₹700' }
  ];

  // Mock services data
  categoryServices = [
    { id: 1, name: 'House Cleaning', price: '₹500', duration: '2 hours', description: 'Complete house cleaning service' },
    { id: 2, name: 'Deep Cleaning', price: '₹800', duration: '3 hours', description: 'Deep cleaning for all rooms' },
    { id: 3, name: 'Kitchen Cleaning', price: '₹300', duration: '1 hour', description: 'Kitchen deep cleaning' },
    { id: 4, name: 'Bathroom Cleaning', price: '₹250', duration: '1 hour', description: 'Bathroom sanitization' }
  ];

  // New service form
  newService = {
    name: '',
    price: '',
    duration: '',
    description: ''
  };

  constructor(private router: Router) {}

  ngOnInit() {
    const user = localStorage.getItem('currentUser');
    if (user) {
      this.technician = JSON.parse(user);
      if (this.technician.type !== 'technician') {
        this.router.navigate(['/login']);
      }
    } else {
      this.router.navigate(['/login']);
    }
  }

  acceptBooking(booking: any) {
    booking.status = 'accepted';
  }

  rejectBooking(booking: any) {
    booking.status = 'rejected';
  }

  completeBooking(booking: any) {
    booking.status = 'completed';
  }

  addService() {
    if (this.newService.name && this.newService.price && this.newService.duration) {
      const service = {
        id: this.categoryServices.length + 1,
        ...this.newService
      };
      this.categoryServices.push(service);
      this.newService = { name: '', price: '', duration: '', description: '' };
      this.activeTab = 'services';
    }
  }

  deleteService(serviceId: number) {
    this.categoryServices = this.categoryServices.filter(s => s.id !== serviceId);
  }

  getPendingCount(): number {
    return this.bookings.filter(b => b.status === 'pending').length;
  }

  getAcceptedCount(): number {
    return this.bookings.filter(b => b.status === 'accepted').length;
  }

  getCompletedCount(): number {
    return this.bookings.filter(b => b.status === 'completed').length;
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}
