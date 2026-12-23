import { type FC, type FormEvent, useState } from 'react';

import { ColorPicker } from '@/components/ColorPicker/ColorPicker.tsx';
import { TextField } from '@/components/Field/Field.tsx';
import { ModalActions } from '@/components/Modal/Modal.tsx';
import { DEFAULT_CATEGORY_COLOR } from '@/data/categoryColors.ts';

export interface CategoryDraft {
  /** Уже нормалізована назва: обрізані пробіли, верхній регістр. */
  name: string;
  color: string;
}

export interface CategoryFormProps {
  submitLabel: string;
  onSubmit: (draft: CategoryDraft) => void;
  onBack: () => void;
}

/** Форма «назва + колір» для створення категорії. Стан скидається при кожному відкритті. */
export const CategoryForm: FC<CategoryFormProps> = ({ submitLabel, onSubmit, onBack }) => {
  const [name, setName] = useState('');
  const [color, setColor] = useState(DEFAULT_CATEGORY_COLOR);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed) {
      onSubmit({ name: trimmed.toUpperCase(), color });
    }
  };

  return (
    <form className="neo-modal-form" onSubmit={handleSubmit} noValidate>
      <TextField
        placeholder="CATEGORY NAME"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <ColorPicker value={color} onChange={setColor} />
      <ModalActions>
        <button type="button" className="neo-btn" onClick={onBack}>BACK</button>
        <button type="submit" className="neo-btn primary">{submitLabel}</button>
      </ModalActions>
    </form>
  );
};
