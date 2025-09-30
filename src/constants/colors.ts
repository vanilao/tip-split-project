export const colors = {
  primary: '#3B82F6',
  secondary: '#64748B',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  background: '#FFFFFF',
  surface: '#F9FAFB',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
} as const;

export type ColorKey = keyof typeof colors;
