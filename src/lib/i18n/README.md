# 📦 Sistema de Traducciones

Este directorio contiene todas las traducciones de la aplicación organizadas por módulos.

## Estructura

```
lib/i18n/
├── common.ts                    # Traducciones globales (nav, hero, timeline, etc.)
├── recap-1-why-bitcoin.ts       # Traducciones del Recap #1
├── recap-2-mempool-space.ts     # Traducciones del Recap #2
├── recap-N-slug.ts              # Traducciones de futuros recaps
├── index.ts                     # Combina todas las traducciones
└── README.md                    # Este archivo
```

## Cómo agregar un nuevo recap

### 1. Crear el archivo de traducciones

Crea un archivo `recap-N-slug.ts` siguiendo este patrón:

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// 📚 RECAP #N: [Título] (N-slug)
// ═══════════════════════════════════════════════════════════════════════════

export const recapNTranslations = {
  es: {
    // Metadata
    "mcN.title": "Título del Recap",
    "mcN.date": "DD Mes YYYY",
    "mcN.description": "Descripción breve...",
    "mcN.subtitle": "Subtítulo descriptivo...",
    "mcN.lecture": "Plan B Program — Lecture N",
    
    // Secciones
    "mcN.intro.title": "Introducción",
    "mcN.intro.desc": "Descripción de la introducción...",
    
    // Quiz
    "mcN.quiz1.q": "Pregunta del quiz",
    "mcN.quiz1.a": "Respuesta correcta del quiz",
    
    // FlashCards
    "mcN.fc.concept.front": "Concepto",
    "mcN.fc.concept.back": "Definición del concepto",
    
    // UI Labels (si aplica)
    "mcN.button.action": "Texto del botón",
  },
  en: {
    // Metadata
    "mcN.title": "Recap Title",
    "mcN.date": "Month DD, YYYY",
    "mcN.description": "Brief description...",
    "mcN.subtitle": "Descriptive subtitle...",
    "mcN.lecture": "Plan B Program — Lecture N",
    
    // Sections
    "mcN.intro.title": "Introduction",
    "mcN.intro.desc": "Introduction description...",
    
    // Quiz
    "mcN.quiz1.q": "Quiz question",
    "mcN.quiz1.a": "Correct answer",
    
    // FlashCards
    "mcN.fc.concept.front": "Concept",
    "mcN.fc.concept.back": "Concept definition",
    
    // UI Labels (if applicable)
    "mcN.button.action": "Button text",
  },
};
```

### 2. Importar en el index.ts

Agrega la importación y mezcla en `index.ts`:

```typescript
import { recapNTranslations } from "./recap-N-slug";

function mergeTranslations(): Record<Locale, Record<string, string>> {
  return {
    es: {
      ...commonTranslations.es,
      ...recap1Translations.es,
      ...recap2Translations.es,
      ...recapNTranslations.es,  // ← Agregar aquí
    },
    en: {
      ...commonTranslations.en,
      ...recap1Translations.en,
      ...recap2Translations.en,
      ...recapNTranslations.en,  // ← Agregar aquí
    },
  };
}
```

### 3. Usar las traducciones en tu componente

```typescript
import { useI18n } from "@/lib/i18n";

export default function RecapNPage() {
  const { t } = useI18n();
  
  return (
    <div>
      <h1>{t("mcN.title")}</h1>
      <p>{t("mcN.subtitle")}</p>
    </div>
  );
}
```

## Convenciones de nomenclatura

- **Prefijo por recap**: `mc1.`, `mc2.`, `mc3.`, etc.
- **Estructura jerárquica**: `mc1.section.property`
- **Abreviaturas comunes**:
  - `fc` = FlashCard
  - `q` = Question (Quiz)
  - `a` = Answer (Quiz)
  - `btn` = Button
  - `desc` = Description

## Tipos de traducciones por recap

### Metadata
```typescript
"mcN.title": "Título principal",
"mcN.date": "Fecha",
"mcN.description": "Descripción corta",
"mcN.subtitle": "Subtítulo",
"mcN.lecture": "Identificador de la clase",
```

### Secciones de contenido
```typescript
"mcN.section.title": "Título de sección",
"mcN.section.desc": "Descripción de sección",
"mcN.section.quote": "Cita textual (si aplica)",
```

### Componentes interactivos (Quiz)
```typescript
"mcN.quiz1.q": "Pregunta",
"mcN.quiz1.a": "Respuesta correcta",
```

### FlashCards
```typescript
"mcN.fc.concept.front": "Frente de la tarjeta",
"mcN.fc.concept.back": "Reverso de la tarjeta",
```

### UI específica
```typescript
"mcN.button.text": "Texto de botón",
"mcN.label.text": "Texto de etiqueta",
"mcN.status.pending": "Estado pendiente",
```

## Ventajas de esta estructura

✅ **Escalabilidad**: Agregar un nuevo recap es solo crear un archivo  
✅ **Mantenibilidad**: Cada recap aislado, fácil de editar  
✅ **Claridad**: Estructura clara con comentarios descriptivos  
✅ **Tipado**: TypeScript infiere correctamente las claves  
✅ **Performance**: Merge en tiempo de compilación, no runtime

## Ejemplo completo

Ver archivos de referencia:
- [common.ts](./common.ts) — Traducciones globales
- [recap-1-why-bitcoin.ts](./recap-1-why-bitcoin.ts) — Ejemplo de recap
- [recap-2-mempool-space.ts](./recap-2-mempool-space.ts) — Ejemplo con UI compleja

---

**Nota**: Al agregar nuevas traducciones, asegúrate de mantener la paridad entre `es` y `en`.
