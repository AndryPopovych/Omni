import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Tool } from '@/types/tool.ts';

// Структура цього стану зберігається в localStorage під ключем `omni-saved-storage`.
// Змінювати поля SavedCategory / Tool можна лише разом із `version` + `migrate`.
export interface SavedCategory {
  id: string;
  name: string;
  color: string;
  items: Tool[];
}

interface SavedStore {
  categories: SavedCategory[];
  /** Створює порожню категорію і повертає її id. */
  addCategory: (name: string, color: string) => string;
  /** Створює категорію одразу з інструментом (одна атомарна зміна стану). */
  addCategoryWithTool: (name: string, color: string, tool: Tool) => string;
  removeCategory: (categoryId: string) => void;
  /** Додає інструмент у категорію; повторне збереження того самого id ігнорується. */
  saveToolToCategory: (categoryId: string, tool: Tool) => void;
  removeToolFromCategory: (categoryId: string, toolId: string) => void;
}

export const useSavedStore = create<SavedStore>()(
  persist(
    (set) => ({
      categories: [
        { id: '1', name: 'NEURAL NETWORKS', color: '#4CC9A6', items: [] },
        { id: '2', name: 'UI INSPIRATION', color: '#FFB703', items: [] },
      ],
      addCategory: (name, color) => {
        const id = crypto.randomUUID();
        set((state) => ({
          categories: [...state.categories, { id, name, color, items: [] }],
        }));
        return id;
      },
      addCategoryWithTool: (name, color, tool) => {
        const id = crypto.randomUUID();
        set((state) => ({
          categories: [...state.categories, { id, name, color, items: [tool] }],
        }));
        return id;
      },
      removeCategory: (categoryId) =>
        set((state) => ({
          categories: state.categories.filter((cat) => cat.id !== categoryId),
        })),
      saveToolToCategory: (categoryId, tool) =>
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId && !cat.items.some((item) => item.id === tool.id)
              ? { ...cat, items: [...cat.items, tool] }
              : cat,
          ),
        })),
      removeToolFromCategory: (categoryId, toolId) =>
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? { ...cat, items: cat.items.filter((item) => item.id !== toolId) }
              : cat,
          ),
        })),
    }),
    {
      name: 'omni-saved-storage',
    },
  ),
);
