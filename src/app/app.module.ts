import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http'; 
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { jwtInterceptor } from './core/interceptors/jwt.interceptor';
import { SecurePasswordDirective } from './shared/directives/secure-password.directive'; 

@NgModule({
  declarations: [
    AppComponent,
    SecurePasswordDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideHttpClient(
      withInterceptors([jwtInterceptor])
    )
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }