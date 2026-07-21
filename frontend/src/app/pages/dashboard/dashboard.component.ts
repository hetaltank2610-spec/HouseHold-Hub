import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  username = '';
  recentBookings = [
    { id: 1, service: 'House Cleaning', date: '2024-01-15', status: 'Completed' },
    { id: 2, service: 'Plumbing', date: '2024-01-20', status: 'In Progress' },
    { id: 3, service: 'Electrical Work', date: '2024-01-25', status: 'Scheduled' }
  ];

  quickServices = [
    { name: 'Cleaning', icon: '🧹' },
    { name: 'Plumber', icon: '🔧' },
    { name: 'Electrician', icon: '⚡' },
    { name: 'Carpenter', icon: '🔨' }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    const user = localStorage.getItem('currentUser');
    if (user) {
      this.username = JSON.parse(user).name;
    } else {
      this.router.navigate(['/login']);
    }
  }

  bookService(serviceName: string) {
    this.router.navigate(['/booking'], { queryParams: { service: serviceName } });
  }
}