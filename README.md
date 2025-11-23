# Ortografía - Aplicación Educativa para Niños de Primaria

Una aplicación interactiva desarrollada con Angular que ayuda a niños españoles de primaria a mejorar su ortografía, con enfoque especial en la identificación de sílabas tónicas y clasificación de palabras según su acentuación (agudas, llanas, esdrújulas).

## ✨ Versión 2.0 - Novedades

- ✅ **Botón Terminar**: Finaliza ejercicios en cualquier momento
- ✅ **Modal de Resultados**: Muestra estadísticas finales con precisión
- ✅ **Mensajes Motivacionales**: Retroalimentación personalizada por desempeño
- ✅ **160 Palabras**: Base de datos expandida (32 por nivel)
- ✅ **Sílabas Verificadas**: Todas las divisiones silábicas corregidas
- ✅ **Repetir Ejercicio**: Opción para reintentar con nuevas palabras

## 🎯 Características

### Componentes Principales

1. **OrtographyComponent** - Componente contenedor principal
   - Selector de curso (2º a 6º de primaria)
   - Menú de selección de ejercicios
   - Gestión del flujo de navegación
   - **Panel de resultados global** con estadísticas

2. **AccentuationComponent** - Ejercicio de identificación de sílabas tónicas
   - Los estudiantes seleccionan la sílaba con el golpe de voz
   - Retroalimentación inmediata
   - Contador de aciertos
   - **Botón "Terminar" para finalizar en cualquier momento**
   - **Modal de confirmación con resultados**
   - Palabras adaptadas por nivel educativo

3. **ClassificationComponent** - Ejercicio de clasificación de palabras
   - Clasificación en categorías: Agudas, Llanas, Esdrújulas
   - Explicaciones detalladas de cada categoría
   - Análisis de sílabas
   - Sistema de puntuación
   - **Botón "Terminar" idéntico al de acentuación**
   - **Modal de resultados con estadísticas**

4. **WordService** - Servicio de gestión de datos
   - Base de datos de **160 palabras** (expandido de 50)
   - **32 palabras por nivel de grado**
   - Todas las sílabas verificadas y corregidas
   - Clasificación de palabras por tipo
   - Selección aleatoria de ejercicios

### Niveles Educativos

- **2º de Primaria (6-7 años)**: 32 palabras simples y comunes
- **3º de Primaria (8-9 años)**: 32 palabras moderadamente complejas
- **4º de Primaria (9-10 años)**: 32 palabras con introducción a esdrújulas
- **5º de Primaria (10-11 años)**: 32 palabras con mayor complejidad
- **6º de Primaria (11-12 años)**: 32 palabras complejas y derivadas

### Sistema de Resultados

**Estadísticas Mostradas:**
- Preguntas totales contestadas
- Número de aciertos
- Porcentaje de precisión

**Mensajes Motivacionales:**
- 100%: "¡Excelente! ¡Eres una máquina! 🌟"
- 90-99%: "¡Muy bien! ¡Vas muy bien! 🎉"
- 75-89%: "¡Bien! Sigue practicando. 👍"
- 60-74%: "Lo estás intentando bien. Practica más. 💪"
- <60%: "Sigue intentando, mejorarás. 🚀"

**Opciones Post-Ejercicio:**
- 🔄 **Repetir Ejercicio**: Reinicia con nuevas palabras
- 📋 **Volver al Menú**: Selecciona otro ejercicio o grado

## 🚀 Desarrollo

### Instalación

```bash
npm install
```

### Servidor de Desarrollo

```bash
ng serve
```

Navega a `http://localhost:4200/` para acceder a la aplicación.

Navega a `http://localhost:4200/`. La aplicación se recargará automáticamente si cambias los archivos.

### Compilar

```bash
ng build
```

Los artefactos compilados se guardarán en el directorio `dist/`.

### Tests

```bash
ng test
```

## 📁 Estructura del Proyecto

```
src/app/
├── components/
│   ├── accentuation/
│   │   ├── accentuation.component.ts
│   │   ├── accentuation.component.html
│   │   └── accentuation.component.css
│   ├── classification/
│   │   ├── classification.component.ts
│   │   ├── classification.component.html
│   │   └── classification.component.css
│   └── ortography/
│       ├── ortography.component.ts
│       ├── ortography.component.html
│       └── ortography.component.css
├── services/
│   └── word.service.ts
├── app.component.ts
├── app.component.html
├── app.component.css
├── app.module.ts
└── app-routing.module.ts
```

## 🎓 Cómo Usar la Aplicación

1. **Seleccionar Curso**: El usuario elige su nivel educativo (2º a 6º de primaria)
2. **Elegir Ejercicio**:
   - **Identificar Sílaba Tónica**: Señala cuál es la sílaba que se pronuncia con más fuerza
   - **Clasificar Palabras**: Categoriza las palabras según su acentuación
3. **Resolver Ejercicios**: Interactúa con la aplicación y recibe retroalimentación
4. **Ver Progreso**: Visualiza tu puntuación y precisión en tiempo real

## 🎨 Características de Diseño

- **Interfaz intuitiva** diseñada para niños
- **Colores vibrantes** y animaciones atractivas
- **Responsive**: Compatible con dispositivos móviles y tablets
- **Retroalimentación clara**: Respuestas correctas/incorrectas con explicaciones
- **Gamificación**: Sistema de puntos y progreso

## 📚 Contenido Educativo

### Palabras Incluidas

La aplicación incluye más de 50 palabras carefully seleccionadas y clasificadas según:
- Nivel educativo
- Tipo de acentuación (aguda, llana, esdrújula)
- Complejidad y relevancia educativa

### Conceptos Enseñados

- **Sílaba Tónica**: La sílaba que se pronuncia con más intensidad
- **Palabras Agudas**: Acento en la última sílaba
- **Palabras Llanas**: Acento en la penúltima sílaba
- **Palabras Esdrújulas**: Acento en la antepenúltima sílaba

## 🛠️ Tecnologías Utilizadas

- Angular 16
- TypeScript
- HTML5
- CSS3
- RxJS

## 📝 Requisitos

- Node.js 16+
- Angular CLI 16+
- npm o yarn

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue o un pull request para sugerir mejoras.

## 📄 Licencia

Este proyecto está disponible bajo licencia MIT.

---

**Nota**: Esta aplicación está diseñada específicamente para el contexto educativo español y utiliza la nomenclatura y conceptos de ortografía de acuerdo con la Real Academia Española (RAE).

