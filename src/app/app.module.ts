import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors, withFetch } from '@angular/common/http'; 
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { jwtInterceptor } from './core/interceptors/jwt.interceptor';
import { SecurePasswordDirective } from './shared/directives/secure-password.directive'; 
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { AuditLogComponent } from './features/admin/pages/audit-log/audit-log.component';
import { HomeComponent } from './features/home/home.component';
import { UserManagementComponent } from './features/admin/pages/user-management/user-management.component';
import { AdminDashboardComponent } from './features/admin/pages/admin-dashboard/admin-dashboard.component';
import { ProfileComponent } from './features/admin/pages/profile/profile.component';
import { AuditLog } from './core/services/audit.service';
import { audit } from 'rxjs';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NavbarComponent,
    AuditLogComponent,
    UserManagementComponent,
    SecurePasswordDirective,
    ProfileComponent,
    AdminDashboardComponent,
    AuditLogComponent
    
  ],
  providers: [
    provideHttpClient(
      withInterceptors([jwtInterceptor]),
      withFetch()
    )
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }