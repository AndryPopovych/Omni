import { FC, useCallback, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';

import { Header } from '@/components/Header/Header.tsx';
import { SaveToCategoryModal } from '@/components/SaveToCategoryModal/SaveToCategoryModal.tsx';
import { ToolCard } from '@/components/ToolCard/ToolCard.tsx';
import { appData } from '@/data/toolsData.ts';
import { accentVar } from '@/theme/accents.ts';
import type { Tool } from '@/types/tool.ts';

export const SectionPage: FC = () => {
  const { sectionId } = useParams<{ sectionId: string }>();
  const currentSection = sectionId ? appData[sectionId.toUpperCase()] : null;

  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [toolToSave, setToolToSave] = useState<Tool | null>(null);

  const closeSaveModal = useCallback(() => setToolToSave(null), []);

  if (!currentSection) {
    return <Navigate to="/" replace />;
  }

  if (activeCategory) {
    const currentCategoryInfo = currentSection.categories.find((c) => c.id === activeCategory);
    const toolsList = currentSection.tools[activeCategory] || [];

    return (
      <div className="app-page">
        <Header
          title={currentCategoryInfo?.name || 'TOOLS'}
          showBack={true}
          onBackClick={() => setActiveCategory(null)}
          accent={currentCategoryInfo?.color}
        />

        <main className="page-content">
          {toolsList.length > 0 ? (
            <div className="neo-panel">
              <div className="neo-list">
                {toolsList.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} onSaveClick={setToolToSave} />
                ))}
              </div>
            </div>
          ) : (
            <div className="empty-state">NO TOOLS IN THIS CATEGORY YET.</div>
          )}
        </main>

        {toolToSave && <SaveToCategoryModal tool={toolToSave} onClose={closeSaveModal} />}
      </div>
    );
  }

  return (
    <div className="app-page">
      <Header title={currentSection.title} showBack={true} accent={currentSection.bgColor} />
      <main className="page-content">
        <div className="neo-panel">
          <div className="neo-list">
            {currentSection.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="neo-list__row neo-list__row--action"
                style={{ '--accent': accentVar(cat.color) }}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span className="neo-swatch" aria-hidden="true" />
                <span className="neo-list__title">{cat.name}</span>
                <span className="neo-chip">{currentSection.tools[cat.id]?.length ?? 0} TOOLS</span>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
