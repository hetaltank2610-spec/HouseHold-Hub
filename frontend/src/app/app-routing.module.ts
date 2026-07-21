import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ServicesComponent } from './pages/services/services.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { BookingComponent } from './pages/booking/booking.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { HouseCareTipsComponent } from './pages/house-care-tips/house-care-tips.component';
import { MaintenanceCalendarComponent } from './pages/maintenance-calendar/maintenance-calendar.component';
import { NotificationsComponent } from './pages/notifications/notifications.component';
import { CategoryDashboardComponent } from './pages/category-dashboard/category-dashboard.component';
import { TechnicianDashboardComponent } from './pages/technician-dashboard/technician-dashboard.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { ContactUsComponent } from './pages/contact-us/contact-us.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'services', component: ServicesComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'booking', component: BookingComponent, canActivate: [AuthGuard] },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'technician-dashboard', component: TechnicianDashboardComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'category-dashboard', component: CategoryDashboardComponent },
  { path: 'house-care-tips', component: HouseCareTipsComponent },
  { path: 'maintenance-calendar', component: MaintenanceCalendarComponent },
  { path: 'notifications', component: NotificationsComponent },
  { path: 'about-us', component: AboutUsComponent },
  { path: 'contact-us', component: ContactUsComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }