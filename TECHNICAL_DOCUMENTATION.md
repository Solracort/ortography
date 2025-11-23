# Documentación Técnica - Aplicación de Ortografía

## Guía de Desarrollo

### Estructura de Componentes

#### 1. OrtographyComponent (Componente Principal)
**Ruta**: `src/app/components/ortography/`

**Responsabilidades**:
- Gestionar el flujo principal de la aplicación
- Mantener el estado del curso seleccionado
- Controlar qué componente se muestra en pantalla

**Propiedades**:
```typescript
selectedGrade: number | null          // Curso seleccionado
grades: Array<{value, label}>        // Lista de cursos disponibles
showAccentuationExercise: boolean    // Mostrar componente de acentuación
showClassificationExercise: boolean  // Mostrar componente de clasificación
```

**Métodos Clave**:
- `selectGrade(grade: number)`: Selecciona un curso
- `startAccentuationExercise()`: Inicia ejercicio de acentuación
- `startClassificationExercise()`: Inicia ejercicio de clasificación
- `goBack()`: Vuelve a la selección de curso
- `backToExerciseSelection()`: Vuelve al menú de ejercicios
- `getGradeLabel()`: Obtiene la etiqueta del curso seleccionado

---

#### 2. AccentuationComponent (Ejercicio de Sílaba Tónica)
**Ruta**: `src/app/components/accentuation/`

**Responsabilidades**:
- Mostrar palabras descompuestas en sílabas
- Permitir seleccionar la sílaba tónica
- Proporcionar retroalimentación
- Mantener estadísticas

**Propiedades**:
```typescript
@Input() grade: number                          // Curso del estudiante
currentWord: Word | null                        // Palabra actual
selectedSyllableIndex: number | null            // Sílaba seleccionada
isAnswerSubmitted: boolean                      // Si se envió respuesta
isCorrect: boolean                              // Si es correcta
score: number                                   // Aciertos
totalQuestions: number                          // Total preguntas
progressPercentage: number                      // Progreso visual
```

**Interfaz Word**:
```typescript
interface Word {
  text: string                                  // Palabra con guiones
  syllables: string[]                           // Array de sílabas
  stressedSyllableIndex: number                 // Índice de sílaba tónica
  type: 'aguda' | 'llana' | 'esdrujula'       // Tipo de palabra
  grade: number                                 // Nivel educativo
}
```

**Flujo de Ejercicio**:
1. Cargar palabra aleatoria del nivel
2. Usuario selecciona sílaba
3. Usuario envía respuesta
4. Mostrar retroalimentación
5. Pasar a siguiente pregunta

---

#### 3. ClassificationComponent (Ejercicio de Clasificación)
**Ruta**: `src/app/components/classification/`

**Responsabilidades**:
- Mostrar palabras completas
- Mostrar opciones de clasificación
- Validar clasificación
- Proporcionar explicaciones

**Propiedades Similares** a AccentuationComponent pero:
```typescript
selectedType: string | null          // Tipo seleccionado
wordTypes: Array<{value, label, description}>  // Categorías disponibles
```

**Explicaciones Incluidas**:
- Definición de cada tipo
- Sílaba tónica identificada
- Descomposición en sílabas

---

#### 4. WordService (Servicio de Datos)
**Ruta**: `src/app/services/word.service.ts`

**Métodos Públicos**:
```typescript
getWordsByGrade(grade: number): Word[]
getRandomWord(grade: number): Word
getWordsByType(grade: number, type: string): Word[]
getAllGrades(): number[]
```

**Base de Datos**:
- 50+ palabras en total
- Distribuidas en 5 niveles (2º a 6º)
- 10 palabras por nivel y tipo (cuando es posible)

---

## Extensibilidad

### Agregar Nuevas Palabras

1. Editar `src/app/services/word.service.ts`
2. Agregar entrada a array `words[]`:

```typescript
{ 
  text: 'pa-la-bra', 
  syllables: ['pa', 'la', 'bra'], 
  stressedSyllableIndex: 0,
  type: 'llana',
  grade: 4
}
```

### Agregar Nuevo Tipo de Ejercicio

1. Crear componente: `ng generate component components/nuevo-ejercicio`
2. Inyectar `WordService`
3. Aceptar `@Input() grade: number`
4. Registrar en `app.module.ts`
5. Agregar botón en `OrtographyComponent`

### Agregar Nuevo Nivel

1. Agregar curso a array `grades[]` en `OrtographyComponent`
2. Agregar palabras correspondientes en `WordService`
3. Actualizar etiqueta en array `grades`

---

## Estilos y Temas

### Paleta de Colores
- **Primario**: `#667eea` (Morado claro)
- **Secundario**: `#764ba2` (Morado oscuro)
- **Éxito**: `#4CAF50` (Verde)
- **Error**: `#f44336` (Rojo)
- **Fondo Gradiente**: `#667eea to #764ba2`

### Variables CSS Reutilizables
Considera extraer colores a CSS custom properties:

```css
:root {
  --color-primary: #667eea;
  --color-secondary: #764ba2;
  --color-success: #4CAF50;
  --color-error: #f44336;
  --border-radius-sm: 8px;
  --border-radius-md: 12px;
  --border-radius-lg: 15px;
}
```

---

## Pruebas

### Casos de Prueba Sugeridos

**AccentuationComponent**:
- ✓ Cargar palabra aleatoria al inicializar
- ✓ Seleccionar sílaba correcta = feedback positivo
- ✓ Seleccionar sílaba incorrecta = feedback negativo
- ✓ Progreso se actualiza correctamente
- ✓ Botón siguiente carga nueva palabra

**ClassificationComponent**:
- ✓ Botones deshabilitados hasta seleccionar
- ✓ Clasificación correcta = éxito
- ✓ Clasificación incorrecta = error
- ✓ Se muestra explicación detallada
- ✓ Precisión se calcula correctamente

**OrtographyComponent**:
- ✓ Todos los cursos se pueden seleccionar
- ✓ Los botones de ejercicio aparecen correctamente
- ✓ Botón atrás vuelve al menú anterior
- ✓ Componentes se muestran/ocultan correctamente

---

## Performance

### Optimizaciones Implementadas
- Carga lazy de datos (palabras por curso)
- Selección aleatoria eficiente
- Componentes independientes (sin compartir estado innecesario)

### Posibles Mejoras
- Implementar `ChangeDetectionStrategy.OnPush`
- Memoizar resultados del servicio
- Implementar virtual scrolling si se agregan muchas palabras

---

## Accesibilidad (A11y)

### Atributos Incluidos
- `aria-label` en botones principales
- Suficiente contraste de colores
- Tamaños de fuente legibles

### Mejoras Futuras
- Navegación por teclado
- Soporte para lectores de pantalla
- ARIA roles adicionales

---

## Compatibilidad

**Navegadores Soportados**:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Dispositivos**:
- Desktop
- Tablets (iPad, Android tablets)
- Mobile (con adaptaciones responsive)

---

## Mantenimiento

### Pasos para Actualizar

1. **Agregar palabras nuevas**: Editar `word.service.ts`
2. **Cambiar estilos**: Editar archivos `.css` correspondientes
3. **Actualizar lógica**: Editar archivos `.ts` respectivos
4. **Regenerar build**: `ng build`

### Versionado
- Siguiendo semver: MAJOR.MINOR.PATCH
- Cambios en contenido = MINOR
- Cambios estructurales = MAJOR
