// "Life at Globe Creater" gallery data — powers the Navbar About → Moments page.
// Currently using Lorem Picsum dummy/placeholder photos (via `image` fields) so the
// page has a realistic photo layout to review. Swap these for real event/office
// photos whenever you have them — drop files in public/moments/ and point `image`
// to e.g. '/moments/annual-outing-2026.jpg'.

export const momentCategories = [
  { id: 'all', label: 'All Moments', icon: 'LayoutGrid', color: '#14B8A6' },
  { id: 'office', label: 'Office Life', icon: 'Building2', color: '#3B82F6' },
  { id: 'events', label: 'Events', icon: 'Calendar', color: '#60A5FA' },
  { id: 'training', label: 'Training', icon: 'GraduationCap', color: '#8B5CF6' },
  { id: 'celebrations', label: 'Celebrations', icon: 'PartyPopper', color: '#C084FC' },
  { id: 'hackathons', label: 'Hackathons', icon: 'Code2', color: '#0F766E' },
  { id: 'csr', label: 'CSR', icon: 'Heart', color: '#14B8A6' },
];

// Quick stats shown in the strip under the hero.
export const momentStats = [
  { icon: 'Users', value: 40, suffix: '+', label: 'Employees', desc: 'Growing Together', color: '#14B8A6' },
  { icon: 'Calendar', value: 15, suffix: '+', label: 'Corporate Events', desc: 'Memorable Moments', color: '#3B82F6' },
  { icon: 'BookOpen', value: 20, suffix: '+', label: 'Training Sessions', desc: 'Learning & Development', color: '#8B5CF6' },
  { icon: 'Heart', value: 6, suffix: '+', label: 'CSR Initiatives', desc: 'Giving Back to Society', color: '#14B8A6' },
];

// Highlighted event, shown as a large banner just under the stats strip.
export const featuredMoment = {
  badge: 'Featured Event',
  title: 'Annual Team Meet 2026',
  desc: 'A day of connection, collaboration and celebration — building stronger teams and creating memories that last.',
  participants: '40+',
  duration: '1 Day',
  location: 'Pune',
  icon: 'Users',
  color: '#14B8A6',
  image: 'https://picsum.photos/seed/gc-teammeet/800/600',
};

// Dummy photos for the hero diamond collage — swap with real office/event shots later.
export const heroCollagePhotos = [
  'https://picsum.photos/seed/gc-collage-1/300/300',
  'https://picsum.photos/seed/gc-collage-2/300/300',
  'https://picsum.photos/seed/gc-collage-3/300/300',
  'https://picsum.photos/seed/gc-collage-4/300/300',
  'https://picsum.photos/seed/gc-collage-5/300/300',
];

export const moments = [
  {
    id: 'annual-outing-2026',
    title: 'Annual Outing 2026',
    desc: 'Team bonding and adventures.',
    date: 'Jan 2026',
    location: 'Pune',
    category: 'office',
    icon: 'Users',
    image: 'https://picsum.photos/seed/gc-outing/600/450',
  },
  {
    id: 'hackathon-night',
    title: 'Hackathon Night',
    desc: 'Code. Innovate. Impact.',
    date: 'Jan 2026',
    location: 'Pune Office',
    category: 'hackathons',
    icon: 'Code2',
    image: 'https://picsum.photos/seed/gc-hackathon/600/450',
  },
  {
    id: 'office-workspace',
    title: 'Office Workspace',
    desc: 'Where ideas take shape.',
    date: 'Dec 2025',
    location: 'Pune Office',
    category: 'office',
    icon: 'Building2',
    image: 'https://picsum.photos/seed/gc-office/600/450',
  },
  {
    id: 'womens-day',
    title: "Women's Day Celebration",
    desc: 'Honoring strength and success.',
    date: 'Mar 2026',
    location: 'Pune Office',
    category: 'celebrations',
    icon: 'PartyPopper',
    image: 'https://picsum.photos/seed/gc-womensday/600/450',
  },
  {
    id: 'ai-workshop',
    title: 'AI Workshop',
    desc: 'Learning the future together.',
    date: 'Nov 2025',
    location: 'Pune Office',
    category: 'training',
    icon: 'GraduationCap',
    image: 'https://picsum.photos/seed/gc-aiworkshop/600/450',
  },
  {
    id: 'sports-day',
    title: 'Sports Day',
    desc: 'Energy. Focus. Teamwork.',
    date: 'Oct 2025',
    location: 'Pune',
    category: 'events',
    icon: 'Trophy',
    image: 'https://picsum.photos/seed/gc-sportsday/600/450',
  },
  {
    id: 'annual-function',
    title: 'Annual Function',
    desc: 'Celebrating our achievements.',
    date: 'Sep 2025',
    location: 'Pune Office',
    category: 'celebrations',
    icon: 'Star',
    image: 'https://picsum.photos/seed/gc-annualfunction/600/450',
  },
  {
    id: 'csr-initiative',
    title: 'CSR Initiative',
    desc: 'Giving back to society.',
    date: 'Aug 2025',
    location: 'Rural Maharashtra',
    category: 'csr',
    icon: 'Heart',
    image: 'https://picsum.photos/seed/gc-csr/600/450',
  },
];

// "Our Journey" milestone timeline.
export const milestones = [
  { year: '2023', title: 'Company Founded', desc: 'The beginning of our incredible journey.', color: '#14B8A6' },
  { year: '2024', title: 'First Hackathon', desc: 'Innovation and creativity came together.', color: '#3B82F6' },
  { year: '2024', title: 'Team Expansion', desc: 'New office, new team, new possibilities.', color: '#8B5CF6' },
  { year: '2025', title: 'CSR Initiative Launch', desc: 'Committed to creating positive impact.', color: '#C084FC' },
  { year: '2026', title: 'Annual Meet 2026', desc: 'Stronger teams, greater dreams.', color: '#0F766E' },
];
