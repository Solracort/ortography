import { Component, Input, OnInit } from '@angular/core';
import { WordService } from '../../services/word.service';

interface AccentWord {
  correct: string;
  wrong: string;
}

@Component({
  selector: 'app-accent-writing',
  templateUrl: './accent-writing.component.html',
  styleUrls: ['./accent-writing.component.css']
})
export class AccentWritingComponent implements OnInit {
  @Input() grade: number | null = null;

  words: AccentWord[] = [];
  currentWordIndex: number = 0;
  userAnswer: string = '';
  showResult: boolean = false;
  isCorrect: boolean = false;
  showExercise: boolean = true;
  questionsCount: number = 10;
  sessionWords: AccentWord[] = [];
  sessionAnswers: { word: string; userAnswer: string; correct: boolean }[] = [];
  showResults: boolean = false;

  constructor(private wordService: WordService) {}

  ngOnInit(): void {
    this.loadAllWords();
  }

  loadAllWords(): void {
    // Cargar las palabras desde accent-words.json usando el servicio WordService
    // Por ahora usamos palabras locales
    this.words = [
      { "correct": "café", "wrong": "cafe" },
      { "correct": "sofá", "wrong": "sofa" },
      { "correct": "jamás", "wrong": "jamas" },
      { "correct": "compás", "wrong": "compas" },
      { "correct": "salud", "wrong": "salud" },
      { "correct": "tenis", "wrong": "tenis" },
      { "correct": "feliz", "wrong": "feliz" },
      { "correct": "carácter", "wrong": "caracter" },
      { "correct": "árbol", "wrong": "arbol" },
      { "correct": "cárcel", "wrong": "carcel" },
      { "correct": "lápiz", "wrong": "lapiz" },
      { "correct": "mármol", "wrong": "marmol" },
      { "correct": "ángel", "wrong": "angel" },
      { "correct": "difícil", "wrong": "dificil" },
      { "correct": "fácil", "wrong": "facil" },
      { "correct": "útil", "wrong": "util" },
      { "correct": "móvil", "wrong": "movil" },
      { "correct": "frágil", "wrong": "fragil" },
      { "correct": "página", "wrong": "pagina" },
      { "correct": "música", "wrong": "musica" },
      { "correct": "lámpara", "wrong": "lampara" },
      { "correct": "teléfono", "wrong": "telefono" },
      { "correct": "matemáticas", "wrong": "matematicas" },
      { "correct": "biología", "wrong": "biologia" },
      { "correct": "geografía", "wrong": "geografia" },
      { "correct": "historia", "wrong": "historia" },
      { "correct": "física", "wrong": "fisica" },
      { "correct": "química", "wrong": "quimica" },
      { "correct": "política", "wrong": "politica" },
      { "correct": "economía", "wrong": "economia" },
      { "correct": "psicología", "wrong": "psicologia" },
      { "correct": "sociología", "wrong": "sociologia" },
      { "correct": "filosofía", "wrong": "filosofia" },
      { "correct": "literatura", "wrong": "literatura" },
      { "correct": "poesía", "wrong": "poesia" },
      { "correct": "energía", "wrong": "energia" },
      { "correct": "alegría", "wrong": "alegria" },
      { "correct": "compañía", "wrong": "compania" },
      { "correct": "garantía", "wrong": "garantia" },
      { "correct": "fantasía", "wrong": "fantasia" },
      { "correct": "melancolía", "wrong": "melancolia" },
      { "correct": "ironía", "wrong": "ironia" },
      { "correct": "ironías", "wrong": "ironias" },
      { "correct": "caridad", "wrong": "caridad" },
      { "correct": "ciudad", "wrong": "ciudad" },
      { "correct": "virtud", "wrong": "virtud" },
      { "correct": "libertad", "wrong": "libertad" },
      { "correct": "mitad", "wrong": "mitad" },
      { "correct": "verdad", "wrong": "verdad" },
      { "correct": "profundidad", "wrong": "profundidad" },
      { "correct": "universidad", "wrong": "universidad" },
      { "correct": "comunidad", "wrong": "comunidad" },
      { "correct": "autoridad", "wrong": "autoridad" },
      { "correct": "velocidad", "wrong": "velocidad" },
      { "correct": "utilidad", "wrong": "utilidad" },
      { "correct": "felicidad", "wrong": "felicidad" },
      { "correct": "realidad", "wrong": "realidad" },
      { "correct": "enfermedad", "wrong": "enfermedad" },
      { "correct": "edad", "wrong": "edad" },
      { "correct": "rabia", "wrong": "rabia" },
      { "correct": "magia", "wrong": "magia" },
      { "correct": "novia", "wrong": "novia" },
      { "correct": "lluvia", "wrong": "lluvia" },
      { "correct": "gracia", "wrong": "gracia" },
      { "correct": "paciencia", "wrong": "paciencia" },
      { "correct": "prudencia", "wrong": "prudencia" },
      { "correct": "distancia", "wrong": "distancia" },
      { "correct": "presencia", "wrong": "presencia" },
      { "correct": "ausencia", "wrong": "ausencia" },
      { "correct": "experiencia", "wrong": "experiencia" },
      { "correct": "existencia", "wrong": "existencia" },
      { "correct": "clemencia", "wrong": "clemencia" },
      { "correct": "herencia", "wrong": "herencia" },
      { "correct": "competencia", "wrong": "competencia" },
      { "correct": "panadería", "wrong": "panaderia" },
      { "correct": "carnicería", "wrong": "carniceria" },
      { "correct": "relojería", "wrong": "relojeria" },
      { "correct": "conserjería", "wrong": "conserjeria" },
      { "correct": "carpintería", "wrong": "carpinteria" },
      { "correct": "zapatería", "wrong": "zapateria" },
      { "correct": "joyería", "wrong": "joyeria" },
      { "correct": "farmacia", "wrong": "farmacia" },
      { "correct": "fotografía", "wrong": "fotografia" },
      { "correct": "tipografía", "wrong": "tipografia" },
      { "correct": "caligrafía", "wrong": "caligrafia" },
      { "correct": "topografía", "wrong": "topografia" },
      { "correct": "biografía", "wrong": "biografia" },
      { "correct": "autobiografía", "wrong": "autobiografia" },
      { "correct": "cinematografía", "wrong": "cinematografia" },
      { "correct": "democracia", "wrong": "democracia" },
      { "correct": "aristocracia", "wrong": "aristocracia" },
      { "correct": "burocracia", "wrong": "burocracia" },
      { "correct": "idiosincrasia", "wrong": "idiosincrasia" },
      { "correct": "elegancia", "wrong": "elegancia" },
      { "correct": "vigilancia", "wrong": "vigilancia" },
      { "correct": "fragancia", "wrong": "fragancia" },
      { "correct": "vagancia", "wrong": "vagancia" },
      { "correct": "sustancia", "wrong": "sustancia" },
      { "correct": "instancia", "wrong": "instancia" },
      { "correct": "circunstancia", "wrong": "circunstancia" },
      { "correct": "arrogancia", "wrong": "arrogancia" }
    ];
    this.startExercise();
  }

  startExercise(): void {
    this.sessionWords = this.getRandomWords(this.questionsCount);
    this.currentWordIndex = 0;
    this.sessionAnswers = [];
    this.showResults = false;
  }

  getRandomWords(count: number): AccentWord[] {
    const shuffled = [...this.words].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }

  get currentWord(): AccentWord | null {
    if (this.sessionWords && this.currentWordIndex < this.sessionWords.length) {
      return this.sessionWords[this.currentWordIndex];
    }
    return null;
  }

  checkAnswer(): void {
    if (!this.currentWord) return;

    const correct = this.userAnswer.trim() === this.currentWord.correct;
    this.isCorrect = correct;
    this.showResult = true;

    this.sessionAnswers.push({
      word: this.currentWord.wrong,
      userAnswer: this.userAnswer.trim(),
      correct: correct
    });
  }

  nextWord(): void {
    this.userAnswer = '';
    this.showResult = false;
    this.currentWordIndex++;

    if (this.currentWordIndex >= this.sessionWords.length) {
      this.finishExercise();
    }
  }

  finishExercise(): void {
    this.showResults = true;
    this.showExercise = false;
  }

  getCorrectCount(): number {
    return this.sessionAnswers.filter(a => a.correct).length;
  }

  getPercentage(): number {
    if (this.sessionAnswers.length === 0) return 0;
    return Math.round((this.getCorrectCount() / this.sessionAnswers.length) * 100);
  }

  getMotivationalMessage(): string {
    const percentage = this.getPercentage();
    if (percentage === 100) {
      return '¡Excelente! ¡Perfecto! 🌟';
    } else if (percentage >= 80) {
      return '¡Muy bien! Sigue así 👍';
    } else if (percentage >= 60) {
      return 'Bien hecho 😊';
    } else if (percentage >= 40) {
      return 'Puedes hacerlo mejor 💪';
    } else {
      return 'Sigue practicando 📚';
    }
  }

  resetExercise(): void {
    this.showExercise = true;
    this.showResults = false;
    this.userAnswer = '';
    this.showResult = false;
    this.sessionAnswers = [];
    this.currentWordIndex = 0;
    this.startExercise();
  }
}
