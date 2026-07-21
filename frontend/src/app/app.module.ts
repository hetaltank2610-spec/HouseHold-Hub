import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { FooterComponent } from './shared/footer/footer.component';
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

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    HomeComponent,
    ServicesComponent,
    LoginComponent,
    RegisterComponent,
    BookingComponent,
    DashboardComponent,
    ProfileComponent,
    HouseCareTipsComponent,
    MaintenanceCalendarComponent,
    NotificationsComponent,
    CategoryDashboardComponent,
    TechnicianDashboardComponent,
    AboutUsComponent,
    ContactUsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }