import { Component, ViewChild } from '@angular/core';
import { OrtographyComponent } from './components/ortography/ortography.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ortography';
  @ViewChild('ortography') ortographyComponent!: OrtographyComponent;

  onAccessExercises(): void {
    this.ortographyComponent.showGrades();
    // Scroll suave a la sección de ejercicios
    setTimeout(() => {
      this.ortographyComponent.showGradeSelection = true;
      const ortographyElement = document.querySelector('app-ortography');
      if (ortographyElement) {
        ortographyElement.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  }
}

