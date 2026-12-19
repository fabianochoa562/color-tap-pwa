
export interface ColorTheme {
  hex: string;
  textColor: string;
}

export function generateRandomColor(): ColorTheme {
  const randomInt = Math.floor(Math.random() * 0xffffff);
  const hex = `#${randomInt.toString(16).padStart(6, '0').toUpperCase()}`;

  const r = (randomInt >> 16) & 255;
  const g = (randomInt >> 8) & 255;
  const b = randomInt & 255;

  // Perceived brightness (YIQ formula)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  const textColor = brightness >= 128 ? '#111111' : '#FFFFFF';

  return { hex, textColor };
}
