import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { WordService, Word } from '../../services/word.service';

@Component({
  selector: 'app-accentuation',
  templateUrl: './accentuation.component.html',
  styleUrls: ['./accentuation.component.css']
})
export class AccentuationComponent implements OnInit {
  @Input() grade!: number;
  @Output() finishExercise = new EventEmitter<{ score: number; total: number; percentage: number }>();

  currentWord: Word | null = null;
  selectedSyllableIndex: number | null = null;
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

  private words: Word[] = [];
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
    this.selectedSyllableIndex = null;
    this.isAnswerSubmitted = false;
    this.showFeedback = false;
  }

  selectSyllable(index: number): void {
    if (!this.isAnswerSubmitted) {
      this.selectedSyllableIndex = index;
    }
  }

  submitAnswer(): void {
    if (this.selectedSyllableIndex === null || !this.currentWord) {
      return;
    }

    this.isAnswerSubmitted = true;
    this.totalQuestions++;

    if (this.selectedSyllableIndex === this.currentWord.stressedSyllableIndex) {
      this.isCorrect = true;
      this.score++;
      this.feedbackMessage = '¡Correcto! 🎉 Excelente trabajo.';
    } else {
      this.isCorrect = false;
      this.feedbackMessage = `Incorrecto. La sílaba tónica es: ${this.currentWord.syllables[this.currentWord.stressedSyllableIndex]}`;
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
