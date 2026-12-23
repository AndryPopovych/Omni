import { FC } from 'react';

import { Header } from '@/components/Header/Header.tsx';
import { type Theme, useThemeStore } from '@/store/themeStore.ts';

import './SettingsPage.css';

const THEMES: ReadonlyArray<{ id: Theme; label: string; previewClass: string }> = [
  { id: 'default', label: 'OMNI CLASSIC', previewClass: 'default-preview' },
  { id: 'white-min', label: 'WHITE MINIMALISM', previewClass: 'white-preview' },
  { id: 'dark-min', label: 'DARK MINIMALISM', previewClass: 'dark-preview' },
];

export const SettingsPage: FC = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="app-page">
      <Header title="⊛ SETTINGS" showBack={true} accent="#6CC24A" />

      <main className="page-content">
        <section className="settings-section">
          <h2 className="settings-title">APP THEME</h2>
          <p className="settings-desc">Choose your visual style. Minimalistic themes remove all tile colors.</p>

          <div className="neo-panel">
            <div className="neo-list" role="radiogroup" aria-label="App theme">
              {THEMES.map(({ id, label, previewClass }) => {
                const active = theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className="neo-list__row neo-list__row--action"
                    onClick={() => setTheme(id)}
                  >
                    <span className={`theme-preview ${previewClass}`} aria-hidden="true" />
                    <span className="neo-list__title">
                      <span className={active ? 'neo-marker' : undefined}>{label}</span>
                    </span>
                    {active && <span className="theme-check" aria-hidden="true">✓</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
