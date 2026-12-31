import type { DesignThemeTag } from '../types';

export type DesignThemeFilterId = 'all' | Lowercase<DesignThemeTag>;

export interface DesignThemeFilter {
  id: DesignThemeFilterId;
  label: string;
  tag?: DesignThemeTag;
  description: string;
  swatch: string;
}

export interface ColorSchemeSpec {
  id: string;
  label: string;
  background: string;
  surface: string;
  primaryText: string;
  mutedText: string;
  accent: string;
  secondaryAccent: string;
  border: string;
}

/**
 * Extensible colour scheme registry for POSTLY LinkedIn post designs.
 * Add new palettes here to make additional themes available across the gallery.
 */
export const COLOR_SCHEME_REGISTRY: Record<string, ColorSchemeSpec> = {
  'sky-white': {
    id: 'sky-white',
    label: 'Sky Blue & White',
    background: '#E0F2FE',
    surface: '#FFFFFF',
    primaryText: '#0F294A',
    mutedText: '#475569',
    accent: '#0284C7',
    secondaryAccent: '#BAE6FD',
    border: '#BFDBFE',
  },
  'cream-beige': {
    id: 'cream-beige',
    label: 'Cream & Beige',
    background: '#FBF6EE',
    surface: '#EFE4D2',
    primaryText: '#3B2F2F',
    mutedText: '#6B5A4E',
    accent: '#B45309',
    secondaryAccent: '#E7D5BC',
    border: '#DECBB0',
  },
  'lavender-pink': {
    id: 'lavender-pink',
    label: 'Lavender & Pink',
    background: '#F3E8FF',
    surface: '#FCE7F3',
    primaryText: '#4C1D95',
    mutedText: '#6B5B82',
    accent: '#DB2777',
    secondaryAccent: '#DDD6FE',
    border: '#E9D5FF',
  },
  'sage-white': {
    id: 'sage-white',
    label: 'Sage Green & White',
    background: '#EDF5EE',
    surface: '#FFFFFF',
    primaryText: '#1B4332',
    mutedText: '#4A6356',
    accent: '#2D6A4F',
    secondaryAccent: '#D8F3DC',
    border: '#B7E4C7',
  },
  'peach-coral': {
    id: 'peach-coral',
    label: 'Peach & Coral',
    background: '#FFF1E6',
    surface: '#FFFFFF',
    primaryText: '#7C2D12',
    mutedText: '#78574A',
    accent: '#EA580C',
    secondaryAccent: '#FFE4D6',
    border: '#FDBA74',
  },
  'soft-gradient': {
    id: 'soft-gradient',
    label: 'Soft Gradients',
    background: '#E0F2FE',
    surface: '#FFFFFF',
    primaryText: '#1E293B',
    mutedText: '#475569',
    accent: '#6366F1',
    secondaryAccent: '#FCE7F3',
    border: '#C7D2FE',
  },
  'navy-white': {
    id: 'navy-white',
    label: 'Navy & White',
    background: '#FFFFFF',
    surface: '#0F294A',
    primaryText: '#0F294A',
    mutedText: '#475569',
    accent: '#0284C7',
    secondaryAccent: '#DBEAFE',
    border: '#CBD5E1',
  },
  'midnight-electric': {
    id: 'midnight-electric',
    label: 'Midnight Black & Electric Blue',
    background: '#06090F',
    surface: '#0C111C',
    primaryText: '#F8FAFC',
    mutedText: '#94A3B8',
    accent: '#2E7BFF',
    secondaryAccent: '#1E293B',
    border: '#1F2B42',
  },
  'sage-cream': {
    id: 'sage-cream',
    label: 'Sage Green & Cream',
    background: '#ECFDF5',
    surface: '#FFFBF5',
    primaryText: '#134E4A',
    mutedText: '#4B5563',
    accent: '#0F766E',
    secondaryAccent: '#FDE68A',
    border: '#A7F3D0',
  },
  'lavender-blush': {
    id: 'lavender-blush',
    label: 'Lavender & Pink',
    background: '#F3E8FF',
    surface: '#FFFFFF',
    primaryText: '#312E81',
    mutedText: '#64748B',
    accent: '#DB2777',
    secondaryAccent: '#FCE7F3',
    border: '#DDD6FE',
  },
  'apricot-sky': {
    id: 'apricot-sky',
    label: 'Peach & Sky',
    background: '#FFF7ED',
    surface: '#FFFFFF',
    primaryText: '#1E293B',
    mutedText: '#64748B',
    accent: '#EA580C',
    secondaryAccent: '#DBEAFE',
    border: '#FED7AA',
  },
  'morning-gradient': {
    id: 'morning-gradient',
    label: 'Soft Gradients',
    background: '#BAE6FD',
    surface: '#FFFFFF',
    primaryText: '#0F294A',
    mutedText: '#334155',
    accent: '#2563EB',
    secondaryAccent: '#EEF2FF',
    border: '#93C5FD',
  },
  'dusk-gradient': {
    id: 'dusk-gradient',
    label: 'Soft Gradients · Night',
    background: '#0B132B',
    surface: '#111D3B',
    primaryText: '#FFFFFF',
    mutedText: '#CBD5E1',
    accent: '#38BDF8',
    secondaryAccent: '#1D4ED8',
    border: '#2563EB',
  },
  'executive-navy': {
    id: 'executive-navy',
    label: 'Navy & White',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    primaryText: '#0F172A',
    mutedText: '#475569',
    accent: '#0EA5E9',
    secondaryAccent: '#E2E8F0',
    border: '#CBD5E1',
  },
  'swiss-ice': {
    id: 'swiss-ice',
    label: 'Navy & White · Minimal',
    background: '#FFFFFF',
    surface: '#F1F5F9',
    primaryText: '#0F294A',
    mutedText: '#475569',
    accent: '#0284C7',
    secondaryAccent: '#E0F2FE',
    border: '#CBD5E1',
  },
};

export const DESIGN_THEME_FILTERS: DesignThemeFilter[] = [
  {
    id: 'all',
    label: 'All Designs',
    description: 'Explore every light, dark, minimal, pastel, gradient, and corporate layout.',
    swatch: 'linear-gradient(135deg, #E0F2FE 0%, #FFFFFF 48%, #0F294A 52%, #2E7BFF 100%)',
  },
  {
    id: 'light',
    label: 'Light',
    tag: 'Light',
    description: 'Bright Sky Blue & White, ivory, and airy editorial layouts.',
    swatch: 'linear-gradient(135deg, #E0F2FE 0%, #FFFFFF 55%, #0284C7 100%)',
  },
  {
    id: 'dark',
    label: 'Dark',
    tag: 'Dark',
    description: 'Moody studio photography and midnight-blue executive graphics.',
    swatch: 'linear-gradient(135deg, #06090F 0%, #111827 55%, #2E7BFF 100%)',
  },
  {
    id: 'minimal',
    label: 'Minimal',
    tag: 'Minimal',
    description: 'Calm whitespace, fine hairline borders, and focused typography.',
    swatch: 'linear-gradient(135deg, #FFFFFF 0%, #F1F5F9 55%, #0F294A 100%)',
  },
  {
    id: 'pastel',
    label: 'Pastel',
    tag: 'Pastel',
    description: 'Soft sage, lavender, blush, and apricot palettes for thoughtful posts.',
    swatch: 'linear-gradient(135deg, #ECFDF5 0%, #F3E8FF 50%, #FFF7ED 100%)',
  },
  {
    id: 'gradient',
    label: 'Gradient',
    tag: 'Gradient',
    description: 'Smooth colour blends with modern layered geometric framing.',
    swatch: 'linear-gradient(135deg, #BAE6FD 0%, #3B82F6 50%, #1D4ED8 100%)',
  },
  {
    id: 'corporate',
    label: 'Corporate',
    tag: 'Corporate',
    description: 'Structured briefings, timelines, and announcements tailored for leaders.',
    swatch: 'linear-gradient(135deg, #F8FAFC 0%, #DBEAFE 45%, #0F294A 100%)',
  },
];

export function getSchemePalettePreview(schemeId?: string): string[] {
  const scheme = schemeId ? COLOR_SCHEME_REGISTRY[schemeId] : undefined;
  if (!scheme) return ['#0C111C', '#1F2B42', '#2E7BFF'];
  return [scheme.background, scheme.surface, scheme.accent, scheme.primaryText];
}
