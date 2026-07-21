import { Component, OnInit } from '@angular/core';
import { AuthService, User } from '../../services/auth.service';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  userProfile: any = {
    phone: '',
    address: '',
    memberSince: '',
    notifications: {
      email: true,
      sms: false,
      marketing: true
    }
  };
  stats: any = {
    totalBookings: 0,
    completedBookings: 0,
    pendingBookings: 0,
    totalSpent: 0
  };
  loading: boolean = true;

  constructor(
    private authService: AuthService,
    private bookingService: BookingService
  ) {}

  ngOnInit() {
    this.user = this.authService.getCurrentUser();
    if (this.user) {
      this.loadUserProfile();
      this.loadUserStats();
    }
  }

  loadUserProfile() {
    // Simulate API call - replace with actual API
    setTimeout(() => {
      this.userProfile = {
        phone: '+91 98765 43210',
        address: '123 Main Street, City, State',
        memberSince: 'January 2024',
        notifications: {
          email: true,
          sms: false,
          marketing: true
        }
      };
    }, 500);
  }

  loadUserStats() {
    this.bookingService.getAllBookings().subscribe({
      next: (bookings: any[]) => {
        const userBookings = bookings.filter(b => b.userEmail === this.user?.email);
        this.stats.totalBookings = userBookings.length;
        this.stats.completedBookings = userBookings.filter(b => b.status === 'completed').length;
        this.stats.pendingBookings = userBookings.filter(b => b.status === 'pending').length;
        this.stats.totalSpent = userBookings.reduce((sum, b) => sum + (b.price || 500), 0);
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error loading stats:', err);
        this.loading = false;
      }
    });
  }

  updateNotification(type: string, event: Event) {
    const target = event.target as HTMLInputElement;
    this.userProfile.notifications[type] = target.checked;
    // Call API to update notification settings
    console.log('Updating notification:', type, target.checked);
  }
}