export const PLATFORMS = {
  x: {
    name: 'X',
    icon: 'logo-twitter',
    color: '#000000',
    maxChars: 280,
  },
  instagram: {
    name: 'Instagram',
    icon: 'logo-instagram',
    color: '#E4405F',
    maxChars: 2200,
  },
  facebook: {
    name: 'Facebook',
    icon: 'logo-facebook',
    color: '#1877F2',
    maxChars: 63206,
  },
  linkedin: {
    name: 'LinkedIn',
    icon: 'logo-linkedin',
    color: '#0A66C2',
    maxChars: 3000,
  },
} as const;

export type PlatformKey = keyof typeof PLATFORMS;
