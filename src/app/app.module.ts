import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http'; 
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { jwtInterceptor } from './core/interceptors/jwt.interceptor';
import { SecurePasswordDirective } from './shared/directives/secure-password.directive'; 
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { withFetch } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    SecurePasswordDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NavbarComponent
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