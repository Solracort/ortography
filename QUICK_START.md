# 🚀 Guía de Inicio Rápido

## Instalación y Ejecución

### 1. Requisitos Previos
- **Node.js** versión 16 o superior
- **npm** versión 8 o superior
- **Angular CLI** versión 16 o superior

### 2. Instalación

```bash
# Navega a la carpeta del proyecto
cd ortography

# Instala las dependencias
npm install
```

### 3. Ejecutar en Desarrollo

```bash
# Inicia el servidor de desarrollo
ng serve

# O usa npm
npm start
```

La aplicación estará disponible en `http://localhost:4200/`

La aplicación se recargará automáticamente cuando hagas cambios en los archivos.

### 4. Construir para Producción

```bash
# Compila la aplicación
ng build --configuration production

# O usa npm
npm run build
```

Los archivos compilados estarán en la carpeta `dist/ortography`

## 📂 Estructura del Proyecto

```
ortography/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── accentuation/          # Componente de sílaba tónica
│   │   │   ├── classification/        # Componente de clasificación
│   │   │   └── ortography/            # Componente principal
│   │   ├── services/
│   │   │   └── word.service.ts        # Servicio de palabras
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.module.ts
│   │   └── ...
│   ├── main.ts
│   ├── index.html
│   └── styles.css
├── angular.json
├── package.json
├── tsconfig.json
├── README.md                          # Documentación principal
├── USER_GUIDE.md                      # Guía para estudiantes
├── TECHNICAL_DOCUMENTATION.md         # Documentación técnica
└── QUICK_START.md                     # Este archivo
```

## 🎮 Uso de la Aplicación

### Para Estudiantes

1. Abre la aplicación en tu navegador
2. Selecciona tu curso (2º a 6º de primaria)
3. Elige un tipo de ejercicio:
   - **Identificar la Sílaba Tónica**: Practica encontrando la sílaba con acento
   - **Clasificar Palabras**: Aprende a clasificar palabras según su acentuación
4. Resuelve ejercicios y recibe retroalimentación inmediata
5. Observa tu progreso en la barra superior

### Para Profesores

1. Asigna la aplicación a los estudiantes
2. Los estudiantes pueden practicar a su propio ritmo
3. La aplicación proporciona retroalimentación detallada
4. Útil como herramienta complementaria en clase

## 🔧 Desarrollo

### Agregar Nuevas Palabras

Edita `src/app/services/word.service.ts`:

```typescript
private words: Word[] = [
  { 
    text: 'mi-pa-la-bra', 
    syllables: ['mi', 'pa', 'la', 'bra'], 
    stressedSyllableIndex: 1,
    type: 'llana',
    grade: 3
  },
  // ... más palabras
];
```

### Personalizar Estilos

Los estilos principales están en:
- `src/app/components/ortography/ortography.component.css` (tema general)
- `src/app/components/accentuation/accentuation.component.css` (ejercicio 1)
- `src/app/components/classification/classification.component.css` (ejercicio 2)

### Crear Nuevos Componentes

```bash
ng generate component components/nuevo-componente
```

## 📊 Características Principales

✅ **5 niveles educativos** - Adaptado para 2º a 6º de primaria
✅ **2 tipos de ejercicios** - Identificación y clasificación
✅ **50+ palabras** - Cuidadosamente seleccionadas y clasificadas
✅ **Retroalimentación inmediata** - Feedback visual y explicativo
✅ **Sistema de puntuación** - Seguimiento del progreso
✅ **Diseño responsive** - Funciona en desktop, tablet y móvil
✅ **Interfaz intuitiva** - Fácil de usar para niños

## 🎯 Objetivos de Aprendizaje

Después de usar esta aplicación, los estudiantes podrán:

- Identificar correctamente la sílaba tónica en palabras
- Clasificar palabras como agudas, llanas o esdrújulas
- Aplicar las reglas de acentuación de la RAE
- Mejorar su ortografía general

## 🐛 Solución de Problemas

### La aplicación no inicia
```bash
# Limpia la caché y reinstala
rm -rf node_modules
rm package-lock.json
npm install
ng serve
```

### Error de puertos
Si el puerto 4200 está en uso:
```bash
ng serve --port 4300
```

### Problemas de compilación
```bash
# Reconstruye la aplicación
ng build --watch
```

## 📚 Documentación Adicional

- **README.md**: Información general del proyecto
- **USER_GUIDE.md**: Guía completa para estudiantes
- **TECHNICAL_DOCUMENTATION.md**: Documentación técnica para desarrolladores

## 💡 Consejos de Uso

1. **En clase**: Usa como actividad complementaria
2. **Tareas**: Asigna específicamente a estudiantes que necesitan refuerzo
3. **Repaso**: Perfecta para repasar antes de exámenes
4. **Proyector**: Funciona bien para demostraciones en clase
5. **Grupos**: Facilita trabajo colaborativo

## 🔗 Enlaces Útiles

- [Documentación de Angular](https://angular.io/docs)
- [Angular CLI](https://angular.io/cli)
- [Real Academia Española - Acentuación](https://www.rae.es/)

## 📞 Soporte

Para reportar problemas o sugerencias, consulta la documentación técnica o contacta al equipo de desarrollo.

## 📄 Licencia

Este proyecto está bajo licencia MIT.

---

**¡Listo para comenzar!** 🎉

Ejecuta `ng serve` y abre tu navegador en `http://localhost:4200/`
