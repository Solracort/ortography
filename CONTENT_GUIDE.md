# 📖 Guía para Agregar Contenido

Esta guía te ayudará a expandir la aplicación con nuevas palabras, ejercicios o funcionalidades.

## 1️⃣ Agregar Nuevas Palabras

### Paso 1: Abrir el Servicio
Abre el archivo: `src/app/services/word.service.ts`

### Paso 2: Entender la Estructura
Cada palabra debe tener esta estructura:

```typescript
{
  text: 'pa-la-bra',                    // Palabra con guiones separando sílabas
  syllables: ['pa', 'la', 'bra'],       // Array de sílabas individuales
  stressedSyllableIndex: 1,              // Índice (0-based) de la sílaba tónica
  type: 'llana',                         // 'aguda', 'llana', o 'esdrujula'
  grade: 3                               // Nivel: 2, 3, 4, 5, o 6
}
```

### Paso 3: Ejemplos Prácticos

#### Palabra Aguda
```typescript
{
  text: 'co-ra-zón',
  syllables: ['co', 'ra', 'zón'],
  stressedSyllableIndex: 2,    // Última sílaba
  type: 'aguda',
  grade: 2
}
```

#### Palabra Llana
```typescript
{
  text: 'li-bro',
  syllables: ['li', 'bro'],
  stressedSyllableIndex: 0,    // Primera sílaba
  type: 'llana',
  grade: 2
}
```

#### Palabra Esdrújula
```typescript
{
  text: 'mu-sica',
  syllables: ['mú', 'si', 'ca'],
  stressedSyllableIndex: 0,    // Primera sílaba (antepenúltima en total)
  type: 'esdrujula',
  grade: 3
}
```

### Paso 4: Agregar al Array
Copia el objeto y pégalo en el array `words[]` dentro de la clase `WordService`.

### Paso 5: Verificar
```bash
ng serve
```

La nueva palabra aparecerá automáticamente en los ejercicios del nivel indicado.

---

## 2️⃣ Crear un Nuevo Tipo de Ejercicio

### Paso 1: Generar el Componente
```bash
ng generate component components/nuevo-ejercicio
```

### Paso 2: Estructura Básica
El componente debe:
- Recibir `@Input() grade: number`
- Usar `WordService` para obtener palabras
- Mantener un sistema de puntuación

Ejemplo template:
```typescript
import { Component, Input, OnInit } from '@angular/core';
import { WordService } from '../../services/word.service';

@Component({
  selector: 'app-nuevo-ejercicio',
  templateUrl: './nuevo-ejercicio.component.html',
  styleUrls: ['./nuevo-ejercicio.component.css']
})
export class NuevoEjercicioComponent implements OnInit {
  @Input() grade!: number;
  score = 0;
  totalQuestions = 0;

  constructor(private wordService: WordService) {}

  ngOnInit(): void {
    // Inicializar
  }
}
```

### Paso 3: Registrar en el Módulo
Edita `src/app/app.module.ts`:

```typescript
import { NuevoEjercicioComponent } from './components/nuevo-ejercicio/nuevo-ejercicio.component';

@NgModule({
  declarations: [
    // ... otros componentes
    NuevoEjercicioComponent
  ],
  // ...
})
```

### Paso 4: Agregar al Menú Principal
Edita `src/app/components/ortography/ortography.component.ts`:

```typescript
showNuevoEjercicio = false;

startNuevoEjercicio(): void {
  if (this.selectedGrade) {
    this.showNuevoEjercicio = true;
    // Ocultar otros ejercicios si es necesario
  }
}
```

Edita `src/app/components/ortography/ortography.component.html`:

```html
<div class="exercise-card">
  <h3>🆕 Nuevo Ejercicio</h3>
  <p>Descripción del nuevo ejercicio</p>
  <button (click)="startNuevoEjercicio()" class="exercise-btn primary">
    Comenzar
  </button>
</div>

<!-- Mostrar componente -->
<div *ngIf="showNuevoEjercicio && selectedGrade">
  <div class="header">
    <button class="back-btn" (click)="backToExerciseSelection()">← Atrás</button>
    <h2>Nuevo Ejercicio</h2>
  </div>
  <app-nuevo-ejercicio [grade]="selectedGrade"></app-nuevo-ejercicio>
</div>
```

---

## 3️⃣ Personalizar Estilos

### Cambiar Colores Principales
En cualquier archivo `.css`:

```css
/* Cambiar color primario */
.primary-color {
  background: #YOUR_COLOR;
}

/* Cambiar gradiente */
.gradient {
  background: linear-gradient(135deg, #COLOR1 0%, #COLOR2 100%);
}
```

### Agregar Tema Oscuro
Crea un nuevo archivo `src/styles-dark.css`:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg-color: #1a1a1a;
    --text-color: #ffffff;
    --primary-color: #667eea;
  }
}
```

---

## 4️⃣ Agregar Nuevos Niveles

### Crear Nivel 7º de Primaria

**Paso 1**: En `OrtographyComponent`:
```typescript
grades = [
  // ... grados existentes
  { value: 7, label: '7º de Primaria (12-13 años)' }
];
```

**Paso 2**: En `WordService`:
```typescript
private words: Word[] = [
  // ... palabras existentes
  // Agregar palabras con grade: 7
  { 
    text: 'de-mo-cra-cia',
    syllables: ['de', 'mo', 'cra', 'cia'],
    stressedSyllableIndex: 2,
    type: 'llana',
    grade: 7
  },
  // ... más palabras de nivel 7
];

getAllGrades(): number[] {
  return [2, 3, 4, 5, 6, 7];  // Agregar 7
}
```

---

## 5️⃣ Agregar Retroalimentación Personalizada

### Para Profesores
Crea un componente de estadísticas:

```typescript
export interface StudentStats {
  grade: number;
  exerciseType: string;
  correctAnswers: number;
  totalAnswers: number;
  timestamp: Date;
}
```

### Guardar Progreso
```typescript
const stats: StudentStats = {
  grade: this.grade,
  exerciseType: 'accentuation',
  correctAnswers: this.score,
  totalAnswers: this.totalQuestions,
  timestamp: new Date()
};

// Guardar en localStorage
localStorage.setItem('ortography-stats', JSON.stringify(stats));
```

---

## 6️⃣ Agregar Sonidos/Multimedia

### Instalar Librería
```bash
npm install ngx-audio-player
```

### Usar en Componente
```typescript
import { NgxAudioPlayerModule } from 'ngx-audio-player';

@NgModule({
  imports: [NgxAudioPlayerModule]
})
export class AppModule { }
```

---

## 7️⃣ Mejorar Acesibilidad

### Agregar ARIA Labels
```html
<button 
  [attr.aria-label]="'Seleccionar sílaba ' + syllable"
  class="syllable-btn">
  {{ syllable }}
</button>
```

### Soporte Teclado
```typescript
@HostListener('keydown', ['$event'])
handleKeyboardEvent(event: KeyboardEvent) {
  if (event.key === 'Enter') {
    this.submitAnswer();
  }
}
```

---

## 🔍 Checklist para Nuevas Características

- [ ] Código compilado sin errores
- [ ] Testeado en múltiples navegadores
- [ ] Responsive en móvil/tablet
- [ ] Documentación actualizada
- [ ] Accesibilidad verificada
- [ ] Performance aceptable

---

## 📋 Plantilla para Nueva Palabra

Copia y modifica esto:

```typescript
{
  text: '[PALABRA_CON_GUIONES]',
  syllables: ['[SILABA1]', '[SILABA2]', '[SILABA3]'],
  stressedSyllableIndex: [NUMERO_SILABA_TONICA],
  type: '[aguda|llana|esdrujula]',
  grade: [2|3|4|5|6]
}
```

---

## 🚀 Desplegar Cambios

```bash
# 1. Compila la aplicación
ng build --configuration production

# 2. Verifica los cambios
ng serve --prod

# 3. Sube los archivos de dist/ a tu servidor
# (instrucciones específicas según tu hosting)
```

---

## 💡 Buenas Prácticas

1. **Palabras**: Asegúrate de que sean apropiadas para el nivel
2. **Acentuación**: Verifica con la RAE si tienes dudas
3. **Sílabas**: Sepáralas correctamente en español
4. **Nombres Propios**: Considera agregar nombres comunes
5. **Testing**: Prueba cada cambio antes de desplegar

---

## ❓ Preguntas Frecuentes de Desarrollo

**P: ¿Cómo sé el índice correcto de la sílaba?**
R: Cuenta desde 0. Primera sílaba = 0, segunda = 1, etc.

**P: ¿Qué pasa si hay un tilde gráfico?**
R: Agrégalo en el array syllables (ej: 'lá')

**P: ¿Puedo agregar palabras con 6+ sílabas?**
R: Sí, pero asegúrate que sean apropiadas para el nivel

**P: ¿Cómo pruebo cambios sin desplegar?**
R: Usa `ng serve` y prueba en http://localhost:4200/

---

¡Diviértete expandiendo la aplicación! 🎉
