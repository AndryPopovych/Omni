import { FC } from 'react';

import type { Tool } from '@/types/tool.ts';

import './ToolCard.css';

interface Props {
  tool: Tool;
  onSaveClick?: (tool: Tool) => void;
  onDeleteClick?: (tool: Tool) => void;
}

/**
 * Інструмент як рядок списку. Рендериться всередині `.neo-panel > .neo-list`;
 * власної тіні не має — тінь у контейнера.
 */
export const ToolCard: FC<Props> = ({ tool, onSaveClick, onDeleteClick }) => (
  <div className="neo-list__row tool-row">
    <div className="tool-row__text">
      <h3 className="tool-row__title">{tool.title}</h3>
      {tool.description && <p className="tool-row__desc">{tool.description}</p>}
    </div>

    <div className="tool-row__actions">
      <a
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
        className="neo-btn primary neo-btn--sm"
      >
        OPEN
      </a>

      {onSaveClick && (
        <button
          type="button"
          className="neo-btn neo-btn--sm"
          onClick={() => onSaveClick(tool)}
        >
          SAVE
        </button>
      )}

      {onDeleteClick && (
        <button
          type="button"
          className="neo-btn neo-btn--sm"
          onClick={() => onDeleteClick(tool)}
        >
          DELETE
        </button>
      )}
    </div>
  </div>
);
