import { type FC, useState } from 'react';

import { CategoryForm } from '@/components/CategoryForm/CategoryForm.tsx';
import { Modal } from '@/components/Modal/Modal.tsx';
import { useSavedStore } from '@/store/savedStore.ts';
import { accentVar } from '@/theme/accents.ts';
import type { Tool } from '@/types/tool.ts';

export interface SaveToCategoryModalProps {
  tool: Tool;
  onClose: () => void;
}

/** Збереження інструмента: вибір наявної категорії або створення нової «на льоту». */
export const SaveToCategoryModal: FC<SaveToCategoryModalProps> = ({ tool, onClose }) => {
  const categories = useSavedStore((state) => state.categories);
  const saveToolToCategory = useSavedStore((state) => state.saveToolToCategory);
  const addCategoryWithTool = useSavedStore((state) => state.addCategoryWithTool);

  const [mode, setMode] = useState<'select' | 'create'>('select');

  if (mode === 'create') {
    return (
      <Modal title="NEW CATEGORY" onClose={onClose} variant="scroll">
        <CategoryForm
          submitLabel="SAVE"
          onBack={() => setMode('select')}
          onSubmit={({ name, color }) => {
            addCategoryWithTool(name, color, tool);
            onClose();
          }}
        />
      </Modal>
    );
  }

  return (
    <Modal title="SAVE TO CATEGORY" onClose={onClose} variant="scroll">
      <p className="neo-modal__text">Where do you want to save <strong>{tool.title}</strong>?</p>

      {categories.length > 0 && (
        <div className="neo-list neo-list--framed">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="neo-list__row neo-list__row--action"
              style={{ '--accent': accentVar(cat.color) }}
              onClick={() => {
                saveToolToCategory(cat.id, tool);
                onClose();
              }}
            >
              <span className="neo-swatch" aria-hidden="true" />
              <span className="neo-list__title">{cat.name}</span>
            </button>
          ))}
        </div>
      )}

      <button type="button" className="neo-btn primary neo-btn--block" onClick={() => setMode('create')}>
        + NEW CATEGORY
      </button>
      <button type="button" className="neo-btn neo-btn--block" onClick={onClose}>CANCEL</button>
    </Modal>
  );
};
