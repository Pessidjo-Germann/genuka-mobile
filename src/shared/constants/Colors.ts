/**
 * Définition des couleurs de l'application Genuka
 */

export const Colors = {
  primary: '#F59E0B',       // Orange/Amber-500
  secondary: '#3B82F6',     // Blue-500
  background: '#FFFFFF',
  surface: '#F9FAFB',       // Gray-50
  text: '#111827',          // Gray-900
  textSecondary: '#6B7280', // Gray-500
  border: '#E5E7EB',        // Gray-200
  success: '#10B981',       // Green-500
  error: '#EF4444',         // Red-500
} as const;

export const Fonts = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
} as const;

export type ColorName = keyof typeof Colors;
export type FontName = keyof typeof Fonts;
