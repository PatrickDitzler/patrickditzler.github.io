// Site-wide details. Change them here and every page updates.
export const site = {
  name: 'Patrick Ditzler',
  description: 'Software, art, and other work by Patrick Ditzler.',
  github: 'https://github.com/patrickditzler',
  linkedin: 'https://www.linkedin.com/in/patrickditzler/',
  // Pages listed in the top navigation, in order.
  // Work is hidden automatically while it has no published entries.
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about/' },
    { label: 'Work', href: '/work/' },
  ],
};

// The kinds of work, in the order they appear on the Work page.
// A work entry must use names from this list. Add a new kind here first.
export const kinds = ['Software', 'Data science', 'AI', 'Art', 'Design'] as const;
export type Kind = (typeof kinds)[number];
