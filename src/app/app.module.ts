import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { OrtographyComponent } from './components/ortography/ortography.component';
import { AccentuationComponent } from './components/accentuation/accentuation.component';
import { ClassificationComponent } from './components/classification/classification.component';
import { HeaderComponent } from './components/header/header.component';
import { TipsCarouselComponent } from './components/tips-carousel/tips-carousel.component';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    AppComponent,
    OrtographyComponent,
    AccentuationComponent,
    ClassificationComponent,
    HeaderComponent,
    TipsCarouselComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    CommonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
