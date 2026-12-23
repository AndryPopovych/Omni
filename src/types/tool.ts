/**
 * Інструмент (сайт) — і в каталозі (`src/data/toolsData.ts`), і в збережених
 * категоріях. Формат збігається з тим, що лежить у persisted `omni-saved-storage`,
 * тому поля не можна перейменовувати без міграції.
 */
export interface Tool {
  id: string;
  title: string;
  url: string;
  description?: string;
}
