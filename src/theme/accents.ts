/**
 * Зіставляє hex-колір (новий друкарський або старий неоновий, що вже лежить
 * у persisted-даних) з CSS-змінною палітри з src/theme.css.
 * Збережені дані не змінюються — лише спосіб показу.
 */
const ACCENT_BY_HEX: Readonly<Record<string, string>> = {
  // Поточна палітра
  '#FFE11B': 'yellow',
  '#FFB703': 'amber',
  '#FF5A5A': 'red',
  '#79D2E6': 'sky',
  '#6CC24A': 'green',
  '#4CC9A6': 'teal',
  '#7C8CFF': 'blue',
  '#FF9AC8': 'pink',
  // Старі неонові кольори (категорії, збережені до редизайну)
  '#2BD2FF': 'sky',
  '#FF4D4D': 'red',
  '#4DFFB8': 'teal',
  '#7A4DFF': 'blue',
  '#FFA64D': 'amber',
  '#FFFF4D': 'yellow',
  '#FF4DF0': 'pink',
  '#A6FF4D': 'green',
};

/** `var(--accent-<name>)` для відомого кольору; невідомий hex повертається як є. */
export function accentVar(hex: string): string {
  const name = ACCENT_BY_HEX[hex.toUpperCase()];
  return name ? `var(--accent-${name})` : hex;
}
