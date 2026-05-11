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

@NgModule({
  declarations: [
    AppComponent,
    SecurePasswordDirective,
    HomeComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NavbarComponent,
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