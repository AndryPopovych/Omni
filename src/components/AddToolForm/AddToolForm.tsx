import { type FC, type FormEvent, useState } from 'react';

import { SelectField, TextField } from '@/components/Field/Field.tsx';
import { ModalActions } from '@/components/Modal/Modal.tsx';
import type { SavedCategory } from '@/store/savedStore.ts';
import type { Tool } from '@/types/tool.ts';

/** Додає https://, якщо користувач ввів адресу без протоколу. */
function normalizeUrl(raw: string): string {
  const url = raw.trim();
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

export interface AddToolFormProps {
  categories: readonly SavedCategory[];
  onSubmit: (categoryId: string, tool: Tool) => void;
  onBack: () => void;
}

/** Форма додавання власного сайту в одну зі збережених категорій. */
export const AddToolForm: FC<AddToolFormProps> = ({ categories, onSubmit, onBack }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '');

  if (categories.length === 0) {
    return (
      <>
        <p className="neo-modal__text">You need to create a category first!</p>
        <button type="button" className="neo-btn neo-btn--block" onClick={onBack}>BACK</button>
      </>
    );
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const categoryExists = categories.some((cat) => cat.id === categoryId);
    if (!title.trim() || !url.trim() || !categoryExists) {
      return;
    }
    onSubmit(categoryId, {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      url: normalizeUrl(url),
    });
  };

  return (
    <form className="neo-modal-form" onSubmit={handleSubmit} noValidate>
      <div className="modal-inputs">
        <TextField
          placeholder="TITLE (E.G. GOOGLE)"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <TextField
          placeholder="DESCRIPTION (OPTIONAL)"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <TextField
          type="url"
          inputMode="url"
          placeholder="URL (HTTPS://...)"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
        />
        <SelectField
          aria-label="Category"
          value={categoryId}
          onChange={(event) => setCategoryId(event.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </SelectField>
      </div>
      <ModalActions>
        <button type="button" className="neo-btn" onClick={onBack}>BACK</button>
        <button type="submit" className="neo-btn primary">ADD</button>
      </ModalActions>
    </form>
  );
};
