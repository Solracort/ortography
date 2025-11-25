import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tips-carousel',
  templateUrl: './tips-carousel.component.html',
  styleUrls: ['./tips-carousel.component.css']
})
export class TipsCarouselComponent implements OnInit {
  tips = [
    {
      title: 'Palabras Agudas',
      description: 'Tienen la tilde en la última sílaba. Ejemplos: café, corazón, ratón.'
    },
    {
      title: 'Palabras Llanas',
      description: 'Tienen la tilde en la penúltima sílaba. Ejemplos: mesa, libro, fácil.'
    },
    {
      title: 'Palabras Esdrújulas',
      description: 'Siempre llevan tilde en la antepenúltima sílaba. Ejemplos: mágico, música, pájaros.'
    },
    {
      title: 'Regla de la H',
      description: 'La letra H es muda. Se usa en: haber, hacer, hablar, hermano.'
    },
    {
      title: 'Regla de la B y V',
      description: 'B: después de M o N. V: después de consonantes y vocales. ¡Practica!'
    },
    {
      title: 'Regla de la C y Z',
      description: 'C: antes de A, O, U. Z: antes de E, I. Ejemplo: caza, cielo.'
    },
    {
      title: 'Regla de la LL y Y',
      description: 'LL en palabras como: llama, lluvia. Y en palabras como: yo, yeso.'
    },
    {
      title: 'Mayúsculas',
      description: 'Usa mayúsculas al inicio de oración, en nombres propios y al inicio de párrafos.'
    }
  ];

  currentIndex = 0;
  displayedTips: any[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.updateDisplayedTips();
  }

  updateDisplayedTips(): void {
    this.displayedTips = [
      this.tips[this.currentIndex],
      this.tips[(this.currentIndex + 1) % this.tips.length],
      this.tips[(this.currentIndex + 2) % this.tips.length]
    ];
  }

  nextTip(): void {
    this.currentIndex = (this.currentIndex + 1) % this.tips.length;
    this.updateDisplayedTips();
  }

  previousTip(): void {
    this.currentIndex = (this.currentIndex - 1 + this.tips.length) % this.tips.length;
    this.updateDisplayedTips();
  }

  goToTip(index: number): void {
    this.currentIndex = index;
    this.updateDisplayedTips();
  }

  goToExercises(): void {
    // Scroll to the exercises section
    const exercisesSection = document.querySelector('app-ortography');
    if (exercisesSection) {
      exercisesSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

