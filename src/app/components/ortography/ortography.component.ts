import { Component, OnInit } from '@angular/core';

interface ExerciseResult {
  score: number;
  total: number;
  percentage: number;
}

@Component({
  selector: 'app-ortography',
  templateUrl: './ortography.component.html',
  styleUrls: ['./ortography.component.css']
})
export class OrtographyComponent implements OnInit {
  selectedGrade: number | null = null;
  showGradeSelection = false;
  grades = [
    { value: 2, label: '2º de Primaria (6-7 años)' },
    { value: 3, label: '3º de Primaria (8-9 años)' },
    { value: 4, label: '4º de Primaria (9-10 años)' },
    { value: 5, label: '5º de Primaria (10-11 años)' },
    { value: 6, label: '6º de Primaria (11-12 años)' }
  ];
  
  showAccentuationExercise = false;
  showClassificationExercise = false;
  showAccentWritingExercise = false;
  showResultsModal = false;
  exerciseResults: ExerciseResult | null = null;
  lastExerciseType: 'accentuation' | 'classification' | 'accent-writing' | null = null;

  constructor() {}

  ngOnInit(): void {
    // Inicializar con un curso por defecto si es necesario
  }

  showGrades(): void {
    this.showGradeSelection = true;
  }

  selectGrade(grade: number): void {
    this.selectedGrade = grade;
    this.showAccentuationExercise = false;
    this.showClassificationExercise = false;
    this.showAccentWritingExercise = false;
  }

  startAccentuationExercise(): void {
    if (this.selectedGrade) {
      this.showAccentuationExercise = true;
      this.showClassificationExercise = false;
      this.showAccentWritingExercise = false;
    }
  }

  startClassificationExercise(): void {
    if (this.selectedGrade) {
      this.showClassificationExercise = true;
      this.showAccentuationExercise = false;
      this.showAccentWritingExercise = false;
    }
  }

  startAccentWritingExercise(): void {
    if (this.selectedGrade) {
      this.showAccentWritingExercise = true;
      this.showAccentuationExercise = false;
      this.showClassificationExercise = false;
    }
  }

  onAccentuationFinish(result: ExerciseResult): void {
    this.exerciseResults = result;
    this.lastExerciseType = 'accentuation';
    this.showResultsModal = true;
    this.showAccentuationExercise = false;
  }

  onClassificationFinish(result: ExerciseResult): void {
    this.exerciseResults = result;
    this.lastExerciseType = 'classification';
    this.showResultsModal = true;
    this.showClassificationExercise = false;
  }

  retakeExercise(): void {
    this.showResultsModal = false;
    if (this.lastExerciseType === 'accentuation') {
      this.startAccentuationExercise();
    } else if (this.lastExerciseType === 'classification') {
      this.startClassificationExercise();
    } else if (this.lastExerciseType === 'accent-writing') {
      this.startAccentWritingExercise();
    }
  }

  goBack(): void {
    this.selectedGrade = null;
    this.showAccentuationExercise = false;
    this.showClassificationExercise = false;
    this.showAccentWritingExercise = false;
    this.showResultsModal = false;
    this.exerciseResults = null;
  }

  backToExerciseSelection(): void {
    this.showAccentuationExercise = false;
    this.showClassificationExercise = false;
    this.showAccentWritingExercise = false;
    this.showResultsModal = false;
    this.exerciseResults = null;
  }

  getGradeLabel(): string {
    const grade = this.grades.find(g => g.value === this.selectedGrade);
    return grade ? grade.label : '';
  }

  getPerformanceMessage(): string {
    if (!this.exerciseResults) return '';
    const { percentage } = this.exerciseResults;
    if (percentage === 100) return '¡Excelente! ¡Eres una máquina! 🌟';
    if (percentage >= 90) return '¡Muy bien! ¡Vas muy bien! 🎉';
    if (percentage >= 75) return '¡Bien! Sigue practicando. 👍';
    if (percentage >= 60) return 'Lo estás intentando bien. Practica más. 💪';
    return 'Sigue intentando, mejorarás. 🚀';
  }
}
