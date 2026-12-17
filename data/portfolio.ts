export type Tone = 'yellow' | 'ink' | 'taupe' | 'white' | 'coral';
export type Enter = 'jump' | 'wipe' | 'cutin' | 'whip' | 'hang' | 'pop';
export type Loop = 'breathe' | 'push' | 'punch' | 'pan' | 'swing' | 'beat';
export type Layout = 'five' | 'four' | 'three' | 'tall' | 'feature' | 'featureRight' | 'pair' | 'quad' | 'photos';

export interface WorkItem {
  image: string;
  title: string;
  href?: string;
  views?: string;
}

export interface WorkGroup {
  layout: Layout;
  enter: Enter;
  loop: Loop;
  items: WorkItem[];
}

export interface WorkSection {
  id?: string;
  name: string;
  tone: Tone;
  title: string;
  accent: string;
  intro: string;
  sideBySide?: boolean;
  groups: WorkGroup[];
}

const aadar = (id: string) => `https://www.instagram.com/aadar.co/reel/${id}/`;
const ametrine = (id: string) => `https://www.instagram.com/ametrine24_/reel/${id}/`;
const youtube = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const short = (id: string) => `https://www.youtube.com/shorts/${id}`;

export const navigation = [
  { label: 'AADAR', href: '#aadar' },
  { label: 'Umang', href: '#umang' },
  { label: 'AVGSS', href: '#avgss' },
  { label: 'Contact', href: '#contact' },
];

export const tools = ['After Effects', 'Premiere Pro', 'Photoshop', 'Illustrator', 'Canva', 'Figma'];

/* Months are counted from August 2022 */
export const timeline = {
  months: 53,
  years: [
    { label: '2023', month: 5 },
    { label: '2024', month: 17 },
    { label: '2025', month: 29 },
    { label: '2026', month: 41 },
  ],
  jobs: [
    {
      company: 'AVGSS Hospitality',
      role: 'Video editor and graphic designer',
      dates: 'Aug 2022 – Sep 2023',
      work: 'People and event videos, photo editing, flyers, motion graphics',
      color: 'var(--taupe)',
      start: 0,
      length: 13,
    },
    {
      company: 'Umang Global Group',
      role: 'Motion graphic designer',
      dates: 'Sep 2023 – Apr 2026',
      work: 'Motion graphics, product films and Shorts',
      color: 'var(--yellow)',
      start: 13,
      length: 31,
    },
    {
      company: 'Integers Insights',
      role: 'Motion graphic designer and video editor',
      dates: 'Apr 2026 – now',
      work: 'Motion graphics, video edits, AI video and images, social media accounts',
      color: '#fff',
      start: 44,
      length: 9,
    },
  ],
};

export const work: WorkSection[] = [
  {
    id: 'aadar',
    name: 'Characters',
    tone: 'ink',
    title: 'Ayurveda with a',
    accent: 'face',
    intro:
      'Animated herb characters for AADAR Ayurveda’s Instagram, made with AI video and image tools. View counts here and below are from 15 December 2026.',
    groups: [
      {
        layout: 'five',
        enter: 'jump',
        loop: 'breathe',
        items: [
          { image: 'c_shilajit', title: 'Shilajit', href: aadar('DXO5uGYKBsw'), views: '54.1k views' },
          { image: 'c_senna', title: 'Senna patti', href: aadar('DXguTyPjPMC'), views: '40.7k views' },
          { image: 'c_jaiphal', title: 'Jaiphal', href: aadar('DY68Mm9KHyO') },
          { image: 'c_aloe', title: 'Aloe vera', href: aadar('DYo6pRcK9V8') },
          { image: 'c_giloy', title: 'Giloy', href: aadar('DYW5F48qz-a') },
        ],
      },
    ],
  },
  {
    name: 'Presenters',
    tone: 'taupe',
    title: 'Product ads with AI',
    accent: 'presenters',
    intro: 'Presenter-led reels for AADAR Ayurveda, with AI-generated people, sets and product shots.',
    groups: [
      {
        layout: 'four',
        enter: 'wipe',
        loop: 'push',
        items: [
          { image: 'a_relax', title: 'Relax Pro', href: aadar('DaDQOKXqzYS') },
          { image: 'a_gym', title: 'Shilajit', href: aadar('DZw7ZDOoKtC') },
          { image: 'a_table', title: 'Ashwagandha', href: aadar('Dc5yTYIxxfQ') },
          { image: 'a_leaf', title: 'Tulsi', href: aadar('DbIIK35IK6s') },
        ],
      },
    ],
  },
  {
    name: 'Live action',
    tone: 'white',
    title: 'Live action, cut for',
    accent: 'Reels',
    intro: 'Talking heads, skits and festival films for AADAR, edited with captions and graphics.',
    groups: [
      {
        layout: 'five',
        enter: 'cutin',
        loop: 'punch',
        items: [
          { image: 'l_water', title: 'Daily water intake', href: aadar('DfoOCHoSkKw') },
          { image: 'l_diwali', title: 'Diwali', href: aadar('De9VunXgAeA'), views: '7k views' },
          { image: 'l_bottle', title: 'Sukoon, office gift', href: aadar('DfZq-AVBsPc') },
          { image: 'l_meals', title: 'Skipping meals', href: aadar('DgAQtLDuvR_') },
          { image: 'l_desk', title: 'Ortho Sure oil', href: aadar('DfpH2xKg8ia') },
        ],
      },
    ],
  },
  {
    id: 'umang',
    name: 'Beadlets',
    tone: 'yellow',
    title: 'Making beadlets',
    accent: 'watchable',
    intro:
      'Explainer films for Umang Global Group, turning encapsulation science into something a buyer gets in a minute or two.',
    groups: [
      {
        layout: 'feature',
        enter: 'whip',
        loop: 'pan',
        items: [
          { image: 'creatigen', title: 'CreatiGen, encapsulated creatine', href: youtube('4QeAk9_z2oE') },
          { image: 'larginine', title: 'L-Arginine beadlets', href: youtube('_kG2bI6tMQM'), views: '16k views' },
          { image: 'vitamine', title: 'Protecting vitamin E', href: youtube('MqHreIeq_Zc'), views: '9k views' },
        ],
      },
      {
        layout: 'three',
        enter: 'whip',
        loop: 'pan',
        items: [
          { image: 'caffeine', title: 'Caffeine beadlets', href: youtube('llnEtWlw_Qg') },
          { image: 'capsaicin', title: 'Encapsulated capsaicin', href: youtube('c2O6tRyqN_s') },
          { image: 'shilajit', title: 'Shilajit beadlets', href: youtube('PsKH-llk4_I') },
        ],
      },
    ],
  },
  {
    name: 'Care',
    tone: 'taupe',
    title: 'Skin, hair and oral',
    accent: 'care',
    intro: 'Films for Umang Particle Science, the group’s personal care line of beads, films and exfoliators.',
    groups: [
      {
        layout: 'featureRight',
        enter: 'wipe',
        loop: 'push',
        items: [
          { image: 'personalcare', title: 'Umang personal care', href: youtube('a7lUkmaubWo'), views: '23k views' },
          { image: 'tinybeads', title: 'Tiny beads, big possibilities', href: youtube('PTZXB-WO99M') },
          { image: 'exfoliators', title: 'Natural exfoliators', href: youtube('jpUq48MyCW4') },
        ],
      },
    ],
  },
  {
    name: 'Machines',
    tone: 'white',
    title: 'Machines in',
    accent: 'motion',
    intro: 'Process films for Umang Engineering that show how lab and production machines work.',
    groups: [
      {
        layout: 'feature',
        enter: 'whip',
        loop: 'pan',
        items: [
          { image: 'labscale', title: 'Lab scale to production scale', href: youtube('jJPug1HUgTw') },
          { image: 'ufbm', title: 'UFBM 120 fluid bed processor', href: youtube('FAgTNbvAGPY') },
          { image: 'usdl', title: 'USDL 900 solid drug layering', href: youtube('ow91P2M3oSk') },
        ],
      },
    ],
  },
  {
    name: 'Shorts',
    tone: 'ink',
    title: 'Umang, in',
    accent: 'Shorts',
    intro: 'Vertical cuts for YouTube: animated cutaways, ingredient reveals and captioned presenters.',
    groups: [
      {
        layout: 'four',
        enter: 'jump',
        loop: 'push',
        items: [
          { image: 's_beadlet', title: 'Plain caffeine vs beadlets', href: short('3KBBeDzKrYs') },
          { image: 's_vitc', title: 'Three beadlets explained', href: short('u1mHSNzJCk0') },
          { image: 's_choice', title: 'Why Umang, part 1', href: short('SzwJi3WTcxw') },
          { image: 's_bio', title: 'Bioavailability, part 2', href: short('cj8KB6C6B2E') },
        ],
      },
    ],
  },
  {
    id: 'avgss',
    name: 'Nights',
    tone: 'yellow',
    title: 'People on a night',
    accent: 'out',
    intro: 'Guest, dance and party reels for Ametrine24, the AVGSS kitchen and bar in Andheri, Mumbai.',
    groups: [
      {
        layout: 'tall',
        enter: 'cutin',
        loop: 'beat',
        items: [
          { image: 'v_dance', title: 'Dance night', href: ametrine('Csfk3vsMKp7'), views: '2.5k views' },
          { image: 'v_party', title: 'Table for the party', href: ametrine('CraJffsOyLO'), views: '1k views' },
          { image: 'v_cheers', title: 'Cheers', href: ametrine('CqUtQa-DJo4'), views: '1k views' },
        ],
      },
    ],
  },
  {
    name: 'Flyers',
    tone: 'taupe',
    title: 'Flyers for a full',
    accent: 'house',
    intro: 'Event flyers and menu graphics for Ametrine24, from New Year’s Eve to an espresso martini.',
    sideBySide: true,
    groups: [
      {
        layout: 'pair',
        enter: 'hang',
        loop: 'swing',
        items: [
          { image: 'f_carnival', title: 'Carnival, New Year’s Eve', href: ametrine('CmlXUQEJAi2') },
          { image: 'f_ladies', title: 'Ladies and Models Night', href: ametrine('CnPQDPMp4-w') },
        ],
      },
      {
        layout: 'quad',
        enter: 'pop',
        loop: 'push',
        items: [
          { image: 'g_magic', title: 'Magic at AM24 drink graphic' },
          { image: 'g_espresso', title: 'Espresso martini graphic' },
          { image: 'g_hummus', title: 'AM24 hummus trio graphic' },
          { image: 'g_whisky', title: 'Whisky Passion graphic' },
        ],
      },
    ],
  },
  {
    name: 'Photos',
    tone: 'white',
    title: 'People at their',
    accent: 'best',
    intro: 'Guest portraits and party photos I edited for Ametrine24, the AVGSS kitchen and bar.',
    groups: [
      {
        layout: 'photos',
        enter: 'pop',
        loop: 'push',
        items: [
          { image: 'k1_coral', title: 'Guest in a coral outfit leaning on a cane chair' },
          { image: 'k2_duo', title: 'Two guests in black, side by side' },
          { image: 'k3_dance', title: 'Guest dancing with her arms up' },
          { image: 'k4_gold', title: 'Guest in front of a gold sequin wall' },
          { image: 'k5_laser', title: 'Guest with red curls and a laser pointer' },
          { image: 'k6_hug', title: 'Guest kissing her friend on the cheek' },
          { image: 'k7_chain', title: 'Portrait of a guest with a gold chain' },
          { image: 'k8_friends', title: 'Two friends with arms around each other' },
        ],
      },
    ],
  },
];

export const contactLinks = [
  { label: 'omkarbandarkar56@gmail.com', href: 'mailto:omkarbandarkar56@gmail.com' },
  { label: 'behance.net/omkarbandarkar', href: 'https://www.behance.net/omkarbandarkar' },
  {
    label: 'linkedin.com/in/omkar-bandarkar-9ab246250',
    href: 'https://www.linkedin.com/in/omkar-bandarkar-9ab246250',
  },
];
