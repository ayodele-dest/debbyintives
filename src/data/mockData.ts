export interface Guest {
  readonly code: string;
  readonly name: string;
  readonly note: string;
  readonly initials: string;
}

export const guests: readonly Guest[] = [
  { code: 'DEBBY01', name: 'Amara', initials: 'AO', note: 'From the late-night calls to the loudest laughs, life is simply lovelier with you in it.' },
  { code: 'DEBBY02', name: 'Zainab', initials: 'ZA', note: 'You have celebrated every chapter with me. I would be so happy to have you beside me for this one.' },
  { code: 'DEBBY03', name: 'Teni', initials: 'TA', note: 'Your joy is contagious, your friendship is precious, and this celebration would not feel complete without you.' },
];

export const traditionalGallery = [
  { src: '/Traditional marriage inspo/WhatsApp Image 2026-12-14 at 4.07.03 PM.jpeg', alt: 'Sky blue lace asoebi dress with matching gele', text: 'A graceful sky-blue lace silhouette with a matching gele.' },
  { src: '/Traditional marriage inspo/WhatsApp Image 2026-12-14 at 4.07.01 PM.jpeg', alt: 'Detailed sky blue lace asoebi style', text: 'Intricate lace, soft shimmer and an elegant structured fit.' },
  { src: '/Traditional marriage inspo/WhatsApp Image 2026-12-14 at 4.07.32 PM.jpeg', alt: 'Asoebi ladies wearing sky blue at a traditional wedding', text: 'The joyful, coordinated celebration we are dreaming of.' },
] as const;

export const transitionImage = {
  src: '/White wedding transition outfit/WhatsApp Image 2026-12-14 at 4.10.30 PM.jpeg',
  alt: 'Bridal party wearing colourful morning robes',
} as const;

export const celebrationItems = [
  { number: '01', title: 'White wedding', text: 'We begin with an intimate morning ceremony as we say our vows.' },
  { number: '02', title: 'A beautiful transition', text: 'Time to change, take pictures and get ready for the celebration ahead.' },
  { number: '03', title: 'Traditional wedding', text: 'Then Lagos comes alive with our traditional marriage celebration.' },
] as const;

export const packageItems = [
  'Two morning robes for both transitions',
  'Sky-blue lace for the traditional wedding',
  'A matching Sego gele',
] as const;
