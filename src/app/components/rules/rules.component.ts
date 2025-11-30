import { Component, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-rules',
  templateUrl: './rules.component.html',
  styleUrls: ['./rules.component.css']
})
export class RulesComponent implements OnInit {
  @Output() accessExercises = new EventEmitter<void>();

  rules = [
    { 
      id: 'accent', 
      label: 'Reglas del Acento',
      icon: '´',
      description: 'Aprende sobre palabras agudas, llanas y esdrújulas'
    },
    { 
      id: 'general', 
      label: 'Reglas Generales',
      icon: '📖',
      description: 'Reglas fundamentales de ortografía'
    },
    { 
      id: 'verbs', 
      label: 'Reglas de Verbos',
      icon: '✍️',
      description: 'Ortografía correcta de formas verbales'
    },
    { 
      id: 'h', 
      label: 'Regla de la H',
      icon: 'H',
      description: 'Cuándo usar la letra H (muda)'
    },
    { 
      id: 'b', 
      label: 'Regla de la B',
      icon: 'B',
      description: 'Uso correcto de la letra B'
    },
    { 
      id: 'v', 
      label: 'Regla de la V',
      icon: 'V',
      description: 'Uso correcto de la letra V'
    },
    { 
      id: 'm', 
      label: 'Regla de la M',
      icon: 'M',
      description: 'Cuándo usar M antes de P y B'
    },
    { 
      id: 'c-z', 
      label: 'Regla de C-Z',
      icon: 'C-Z',
      description: 'Uso correcto de C y Z'
    },
    { 
      id: 'g-j', 
      label: 'Regla de G-J',
      icon: 'G-J',
      description: 'Uso correcto de G y J'
    },
    { 
      id: 'll-x', 
      label: 'Regla de LL-X',
      icon: 'Ll',
      description: 'Diferencias entre LL y X'
    }
  ];

  selectedRule: string | null = null;

  ngOnInit(): void {
  }

  selectRule(ruleId: string): void {
    this.selectedRule = ruleId;
  }

  goBack(): void {
    this.selectedRule = null;
  }

  onAccessExercises(): void {
    this.accessExercises.emit();
  }
}

