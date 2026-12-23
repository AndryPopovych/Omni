import { ReactNode, FC } from 'react';
import { accentVar } from '@/theme/accents.ts';

import './MenuCard.css';

export interface MenuCardProps {
  title: string;
  color: string;
  icon: ReactNode;
  onClick?: () => void;
}

export const MenuCard: FC<MenuCardProps> = ({ title, color, icon, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ '--accent': accentVar(color) }}
      className="menu-card"
    >
      <div className="menu-card__icon">{icon}</div>
      <span className="menu-card__title">{title}</span>
    </button>
  );
};