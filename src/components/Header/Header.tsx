import { FC, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

import { accentVar } from '@/theme/accents.ts';

import './Header.css';

export interface HeaderProps {
  title: string;
  showBack?: boolean;
  /** Власна дія «назад»; без неї — navigate(-1). */
  onBackClick?: () => void;
  /** Акцент розділу: колір маркера під заголовком. */
  accent?: string;
  rightElement?: ReactNode;
}

export const Header: FC<HeaderProps> = ({ title, showBack = false, onBackClick, accent, rightElement }) => {
  const navigate = useNavigate();

  return (
    <header className="omni-universal-header">
      <div className="omni-header-left">
        {showBack && (
          <button
            type="button"
            className="neo-btn-icon"
            aria-label="Back"
            onClick={onBackClick ?? (() => navigate(-1))}
          >
            {'<'}
          </button>
        )}
        <h1 className="omni-header-title">
          <span
            className="neo-marker"
            style={accent ? { '--marker-color': accentVar(accent) } : undefined}
          >
            {title}
          </span>
        </h1>
      </div>
      <div className="omni-header-right">
        {rightElement}
      </div>
    </header>
  );
};
