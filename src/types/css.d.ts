import 'react';

declare module 'react' {
  interface CSSProperties {
    /** Акцентний колір елемента; CSS читає його як var(--tile, var(--accent)). */
    '--accent'?: string;
    /** Колір маркера-хайлайтера (.neo-marker) для цього елемента. */
    '--marker-color'?: string;
  }
}
