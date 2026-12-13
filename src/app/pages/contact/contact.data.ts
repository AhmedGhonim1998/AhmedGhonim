export interface ContactChannel {
  icon: string;
  iconWrapClass: string;
  title: string;
  subtitle: string;
  href: string;
}

export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

// Web3Forms routes every submission to the account email: aahmed.aashraff1998@gmail.com
export const WEB3FORMS_ACCESS_KEY = 'c24787f6-0bcf-4ab7-9a0a-ea0e1d6f61d6';

export const CONTACT_EMAIL = 'aahmed.aashraff1998@gmail.com';

export const CONTACT_TOPICS: string[] = [
  'Engineering Role',
  'Enterprise Project',
  'Technical Advisory',
  'General Inquiry',
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    icon: 'badge',
    iconWrapClass:
      'w-10 h-10 rounded bg-secondary-container border border-primary/40 flex items-center justify-center shrink-0',
    title: 'Connect on LinkedIn',
    subtitle: 'Direct professional messaging',
    href: 'https://www.linkedin.com/in/ahmed-ashraf-837a88209/',
  },
  {
    icon: 'code',
    iconWrapClass:
      'w-10 h-10 rounded bg-surface-container-high border border-outline-variant flex items-center justify-center shrink-0',
    title: 'GitHub Profile',
    subtitle: 'AhmedGhonim1998 · Personal projects',
    href: 'https://github.com/AhmedGhonim1998',
  },
];

export const DISCUSSION_AREAS: string[] = [
  'Full Stack Software Engineering roles (.NET, C#, Angular, SQL Server)',
  'Enterprise application architecture & legacy system modernization',
  'Technical leadership, workflow design & cross-team collaboration',
];
