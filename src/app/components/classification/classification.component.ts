import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { WordService, Word } from '../../services/word.service';

@Component({
  selector: 'app-classification',
  templateUrl: './classification.component.html',
  styleUrls: ['./classification.component.css']
})
export class ClassificationComponent implements OnInit {
  @Input() grade!: number;
  @Output() finishExercise = new EventEmitter<{ score: number; total: number; percentage: number }>();

  currentWord: Word | null = null;
  selectedType: string | null = null;
  isAnswerSubmitted = false;
  isCorrect = false;
  score = 0;
  totalQuestions = 0;
  progressPercentage = 0;
  showFeedback = false;
  feedbackMessage = '';
  showFinishModal = false;
  currentWordIndex = 0;
  maxQuestions = 10;
  showQuestionSelector = true;
  selectedNumQuestions = 10;

  wordTypes = [
    { value: 'aguda', label: 'AGUDA', description: 'Acento en la última sílaba' },
    { value: 'llana', label: 'LLANA', description: 'Acento en la penúltima sílaba' },
    { value: 'esdrujula', label: 'ESDRÚJULA', description: 'Acento en la antepenúltima sílaba' }
  ];

  private sessionWords: Word[] = [];

  constructor(private wordService: WordService) {}

  ngOnInit(): void {
    // No cargar palabras hasta que se seleccione el número de preguntas
  }

  startExercise(numQuestions: number): void {
    this.selectedNumQuestions = numQuestions;
    this.maxQuestions = numQuestions;
    this.showQuestionSelector = false;
    this.loadSessionWords();
    this.loadNextWord();
  }

  loadSessionWords(): void {
    // Selecciona N palabras aleatorias para esta sesión
    this.sessionWords = this.wordService.getRandomWordsForSession(this.grade, this.selectedNumQuestions);
  }

  loadNextWord(): void {
    if (this.currentWordIndex >= this.sessionWords.length) {
      return;
    }
    this.currentWord = this.sessionWords[this.currentWordIndex];
    this.currentWordIndex++;
    this.selectedType = null;
    this.isAnswerSubmitted = false;
    this.showFeedback = false;
  }

  selectType(type: string): void {
    if (!this.isAnswerSubmitted) {
      this.selectedType = type;
    }
  }

  submitAnswer(): void {
    if (!this.selectedType || !this.currentWord) {
      return;
    }

    this.isAnswerSubmitted = true;
    this.totalQuestions++;

    if (this.selectedType === this.currentWord.type) {
      this.isCorrect = true;
      this.score++;
      this.feedbackMessage = '¡Correcto! 🎉 Excelente clasificación.';
    } else {
      this.isCorrect = false;
      const correctType = this.wordTypes.find(t => t.value === this.currentWord?.type);
      this.feedbackMessage = `Incorrecto. Esta palabra es ${correctType?.label}.`;
    }

    this.showFeedback = true;
    this.updateProgress();
  }

  nextQuestion(): void {
    this.loadNextWord();
  }

  updateProgress(): void {
    if (this.totalQuestions > 0) {
      this.progressPercentage = (this.score / this.totalQuestions) * 100;
    }
  }

  getAccuracyPercentage(): number {
    if (this.totalQuestions === 0) return 0;
    return Math.round((this.score / this.totalQuestions) * 100);
  }

  getTypeButtonClass(type: string): string {
    if (!this.isAnswerSubmitted) {
      return this.selectedType === type ? 'selected' : '';
    }
    if (type === this.currentWord?.type) {
      return 'correct';
    }
    return this.selectedType === type ? 'incorrect' : '';
  }

  finishButtonClicked(): void {
    this.showFinishModal = true;
  }

  confirmFinish(): void {
    const accuracy = this.getAccuracyPercentage();
    this.finishExercise.emit({
      score: this.score,
      total: this.totalQuestions,
      percentage: accuracy
    });
  }

  cancelFinish(): void {
    this.showFinishModal = false;
  }
}
