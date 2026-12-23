import { FC, useCallback, useState } from 'react';

import { AddToolForm } from '@/components/AddToolForm/AddToolForm.tsx';
import { CategoryForm } from '@/components/CategoryForm/CategoryForm.tsx';
import { Header } from '@/components/Header/Header.tsx';
import { ConfirmModal } from '@/components/Modal/ConfirmModal.tsx';
import { Modal } from '@/components/Modal/Modal.tsx';
import { ToolCard } from '@/components/ToolCard/ToolCard.tsx';
import { useSavedStore } from '@/store/savedStore.ts';
import { accentVar } from '@/theme/accents.ts';

/** Яке модальне вікно зараз відкрите (одночасно — не більше одного). */
type SavedModal = 'none' | 'menu' | 'new-category' | 'new-item' | 'confirm-delete';

export const SavedPage: FC = () => {
  const categories = useSavedStore((state) => state.categories);
  const addCategory = useSavedStore((state) => state.addCategory);
  const removeCategory = useSavedStore((state) => state.removeCategory);
  const saveToolToCategory = useSavedStore((state) => state.saveToolToCategory);
  const removeToolFromCategory = useSavedStore((state) => state.removeToolFromCategory);

  const [modal, setModal] = useState<SavedModal>('none');
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);

  const closeModal = useCallback(() => setModal('none'), []);

  const activeCategory = activeCategoryId
    ? categories.find((cat) => cat.id === activeCategoryId)
    : undefined;

  // ВІДМАЛЬОВКА: ВІДКРИТА КОНКРЕТНА КАТЕГОРІЯ
  if (activeCategory) {
    const handleDeleteCategory = () => {
      removeCategory(activeCategory.id);
      setActiveCategoryId(null);
      closeModal();
    };

    return (
      <div className="app-page">
        <Header
          title={activeCategory.name}
          showBack={true}
          onBackClick={() => setActiveCategoryId(null)}
          accent={activeCategory.color}
          rightElement={
            <button
              type="button"
              className="neo-btn-icon danger"
              aria-label="Delete category"
              onClick={() => setModal('confirm-delete')}
            >
              🗑
            </button>
          }
        />
        <main className="page-content">
          {activeCategory.items.length > 0 ? (
            <div className="neo-panel">
              <div className="neo-list">
                {activeCategory.items.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    onDeleteClick={(t) => removeToolFromCategory(activeCategory.id, t.id)}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="empty-state">NO SAVED TOOLS HERE YET.</div>
          )}
        </main>

        {modal === 'confirm-delete' && (
          <ConfirmModal
            title={`DELETE ${activeCategory.name}?`}
            onConfirm={handleDeleteCategory}
            onCancel={closeModal}
          />
        )}
      </div>
    );
  }

  // ВІДМАЛЬОВКА: ГОЛОВНИЙ ЕКРАН SAVED ТА МОДАЛКИ СТВОРЕННЯ
  return (
    <div className="app-page">
      <Header
        title="♪ SAVED"
        showBack={true}
        accent="#79D2E6"
        rightElement={
          <button
            type="button"
            className="neo-btn-icon primary"
            aria-label="Add"
            onClick={() => setModal('menu')}
          >
            +
          </button>
        }
      />

      <main className="page-content">
        {categories.length > 0 ? (
          <div className="neo-panel">
            <div className="neo-list">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className="neo-list__row neo-list__row--action"
                  style={{ '--accent': accentVar(category.color) }}
                  onClick={() => setActiveCategoryId(category.id)}
                >
                  <span className="neo-swatch" aria-hidden="true" />
                  <span className="neo-list__title">{category.name}</span>
                  <span className="neo-chip">{category.items.length} ITEMS</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="empty-state">NO CATEGORIES YET. TAP + TO CREATE ONE.</div>
        )}
      </main>

      {/* ПРОМІЖНЕ МЕНЮ */}
      {modal === 'menu' && (
        <Modal title="WHAT TO ADD?" onClose={closeModal}>
          <div className="modal-inputs">
            <button type="button" className="neo-btn primary" onClick={() => setModal('new-category')}>
              NEW CATEGORY
            </button>
            <button type="button" className="neo-btn danger" onClick={() => setModal('new-item')}>
              NEW ITEM
            </button>
          </div>
          <button type="button" className="neo-btn neo-btn--block" onClick={closeModal}>CANCEL</button>
        </Modal>
      )}

      {/* СТВОРЕННЯ КАТЕГОРІЇ */}
      {modal === 'new-category' && (
        <Modal title="NEW CATEGORY" onClose={closeModal}>
          <CategoryForm
            submitLabel="ADD"
            onBack={() => setModal('menu')}
            onSubmit={({ name, color }) => {
              addCategory(name, color);
              closeModal();
            }}
          />
        </Modal>
      )}

      {/* ДОДАВАННЯ ВЛАСНОГО САЙТУ */}
      {modal === 'new-item' && (
        <Modal title="NEW ITEM" onClose={closeModal}>
          <AddToolForm
            categories={categories}
            onBack={() => setModal('menu')}
            onSubmit={(categoryId, tool) => {
              saveToolToCategory(categoryId, tool);
              closeModal();
            }}
          />
        </Modal>
      )}
    </div>
  );
};
