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

  onHomeClicked(): void {
    // Resetear el componente de ortografía
    this.ortographyComponent.selectedGrade = null;
    this.ortographyComponent.showGradeSelection = false;
    this.ortographyComponent.showAccentuationExercise = false;
    this.ortographyComponent.showClassificationExercise = false;
    
    // Scroll suave hacia el inicio (header + tips)
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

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

