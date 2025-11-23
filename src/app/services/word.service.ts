import { Injectable } from '@angular/core';
import grade2Words from '../../assets/words/grade-2.json';
import grade3Words from '../../assets/words/grade-3.json';
import grade4Words from '../../assets/words/grade-4.json';
import grade5Words from '../../assets/words/grade-5.json';
import grade6Words from '../../assets/words/grade-6.json';

export interface Word {
  text: string;
  syllables: string[];
  stressedSyllableIndex: number;
  type: 'aguda' | 'llana' | 'esdrujula';
  grade: number;
}

@Injectable({
  providedIn: 'root'
})
export class WordService {
  private words: Word[] = [
    ...grade2Words as Word[],
    ...grade3Words as Word[],
    ...grade4Words as Word[],
    ...grade5Words as Word[],
    ...grade6Words as Word[]
  ];

  private sessionWords: Word[] = [];

  constructor() {}

  /**
   * Get all words for a specific grade
   */
  getWordsByGrade(grade: number): Word[] {
    return this.words.filter(word => word.grade === grade);
  }

  /**
   * Get 10 random words from a specific grade for a session
   */
  getSessionWords(grade: number): Word[] {
    const wordsForGrade = this.getWordsByGrade(grade);
    const shuffled = [...wordsForGrade].sort(() => Math.random() - 0.5);
    this.sessionWords = shuffled.slice(0, Math.min(10, shuffled.length));
    return this.sessionWords;
  }

  /**
   * Get current session words
   */
  getCurrentSessionWords(): Word[] {
    return this.sessionWords;
  }

  /**
   * Get a random word from current session
   */
  getRandomSessionWord(): Word | undefined {
    if (this.sessionWords.length === 0) return undefined;
    return this.sessionWords[Math.floor(Math.random() * this.sessionWords.length)];
  }

  /**
   * Get a random word from a specific grade
   */
  getRandomWord(grade: number): Word {
    const wordsForGrade = this.getWordsByGrade(grade);
    return wordsForGrade[Math.floor(Math.random() * wordsForGrade.length)];
  }

  /**
   * Get words of a specific type from a grade
   */
  getWordsByType(grade: number, type: 'aguda' | 'llana' | 'esdrujula'): Word[] {
    return this.words.filter(word => word.grade === grade && word.type === type);
  }

  /**
   * Get all available grades
   */
  getAllGrades(): number[] {
    return Array.from(new Set(this.words.map(word => word.grade))).sort();
  }

  /**
   * Get random words for a session (10 words)
   */
  getRandomWordsForSession(grade: number, count: number = 10): Word[] {
    const wordsForGrade = this.getWordsByGrade(grade);
    const shuffled = [...wordsForGrade].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }
}
