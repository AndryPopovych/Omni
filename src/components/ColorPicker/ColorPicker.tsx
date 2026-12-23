import type { FC } from 'react';

import { CATEGORY_COLORS } from '@/data/categoryColors.ts';
import { accentVar } from '@/theme/accents.ts';

import './ColorPicker.css';

export interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  colors?: readonly string[];
}

/** Вибір кольору категорії. Свотчі завжди показують справжній колір, за будь-якої теми. */
export const ColorPicker: FC<ColorPickerProps> = ({ value, onChange, colors = CATEGORY_COLORS }) => (
  <div className="color-picker" role="radiogroup" aria-label="Category color">
    {colors.map((color) => (
      <button
        key={color}
        type="button"
        role="radio"
        aria-checked={value === color}
        aria-label={color}
        className={value === color ? 'color-swatch selected' : 'color-swatch'}
        style={{ backgroundColor: accentVar(color) }}
        onClick={() => onChange(color)}
      />
    ))}
  </div>
);
