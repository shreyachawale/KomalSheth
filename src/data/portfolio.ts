import Liveevent1 from '../assets/Live Event 1.mp4';
import pancake from '../assets/99pan.jpg';
import barclays from '../assets/barclayss.jpg';
import abk from '../assets/abk.mp4';
import deli from '../assets/Happiness Deli.jpeg';
import Publicspeaking from '../assets/Public speaking.mp4';
import Foodworkshop from '../assets/Food Workshop.mp4'
import Artworkshop from '../assets/Art Workshop.mp4';
import Publicspeaking1 from '../assets/Publicspeaking.mp4'
import event from '../assets/Live events.jpeg'
import interview from '../assets/Interviews.mp4';
import wedding from '../assets/Wedding.mp4';
import interview2 from '../assets/Interview2.mp4';
import celebrity from '../assets/Celebrity.mp4';

export interface GalleryItem {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  caption?: string;
}

export interface CategoryCard {
  id: string;
  title: string;
  coverImage?: string;
  video?: string;
  gallery: GalleryItem[];
}

export interface ClientCard {
  id: string;
  name: string;
  image?: string;
  video?: string;
  description: string;
  caseStudy?: string;
}

export interface WorkshopCategory {
  id: string;
  title: string;
  coverImage: string;
  video?: string;
  gallery: GalleryItem[];
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  photo: string;
  review: string;
}

// ---------------------------------------------------------------------------
// HOME / HERO
// ---------------------------------------------------------------------------

export const heroData = {
  name: 'Komal Sheth',
  roles: 'Presenter • Emcee • Event Curator • Publisher • Performer',
  statement: 'Creating experiences. Connecting audiences. Telling stories.',
  intro:
    'From commanding the stage to curating experiences and creating compelling content, Komal Sheth brings together communication, creativity and audience engagement across events, media and publishing.',
  ctaPrimary: 'Watch Me in Action',
  ctaSecondary: 'Book Komal',
};

/** The one-line positioning statement Komal wants to lead with. */
export const brandStatement = "She doesn't just host the event. She owns the room.";

// ---------------------------------------------------------------------------
// PRESENTING — on-stage hosting, anchoring, live shows
// ---------------------------------------------------------------------------

export const presentingIntro = {
  eyebrow: 'Presenting',
  title: 'The Voice. The Energy. The Experience.',
  subtitle: 'Emceeing, anchoring, live shows, corporate events and entertainment — owning the stage from open to close.',
};

export const presentingCategories: CategoryCard[] = [
  {
    id: 'live-events',
    title: 'Live Events',
    coverImage: event,
    gallery: [
      { type: 'video', src: Liveevent1, caption: 'Live Event Hosting' },
      { type: 'image', src: 'https://images.pexels.com/photos/2609/pexels-photo-2609.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Audience Engagement' },
      { type: 'image', src: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Stage Performance' },
      { type: 'image', src: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Event Opening' },
    ],
  },
  {
    id: 'weddings',
    title: 'Weddings',
    video: wedding,
    gallery: [
      { type: 'image', src: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Wedding Emceeing' },
      { type: 'image', src: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Ceremony Hosting' },
      { type: 'image', src: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Reception Night' },
      { type: 'image', src: 'https://images.pexels.com/photos/2959343/pexels-photo-2959343.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Sangeet Night' },
    ],
  },
  {
    id: 'corporate',
    title: 'Corporate Events',
    video: Publicspeaking1,
    gallery: [
      { type: 'image', src: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Corporate Gala' },
      { type: 'image', src: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Conference Stage' },
      { type: 'image', src: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Award Ceremony' },
    ],
  },
  {
    id: 'celebrity-hni',
    title: 'Celebrity & HNI Events',
    video: celebrity,
    gallery: [
      { type: 'image', src: 'https://images.pexels.com/photos/3171837/pexels-photo-3171837.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Celebrity Event' },
      { type: 'image', src: 'https://images.pexels.com/photos/2261477/pexels-photo-2261477.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'VIP Gathering' },
      { type: 'image', src: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'High-profile Evening' },
    ],
  },
];

// ---------------------------------------------------------------------------
// ON CAMERA — screen and media work
// ---------------------------------------------------------------------------

export const onCameraIntro = {
  eyebrow: 'On Camera',
  title: 'From the Stage to the Screen.',
  subtitle: 'Interviews, digital and TV hosting, and media appearances — the same energy, framed for the lens.',
};

export const onCameraCategories: CategoryCard[] = [
  {
    id: 'digital-tv',
    title: 'Digital / TV Shows',
    video: interview,
    gallery: [
      { type: 'image', src: 'https://images.pexels.com/photos/2580331/pexels-photo-2580331.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'TV Show Hosting' },
      { type: 'image', src: 'https://images.pexels.com/photos/2873486/pexels-photo-2873486.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Digital Broadcast' },
      { type: 'video', src: 'https://www.w3schools.com/html/mov_bbb.mp4', poster: 'https://images.pexels.com/photos/2580331/pexels-photo-2580331.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Showreel Clip' },
    ],
  },
  {
    id: 'interviews',
    title: 'Interviews',
    video: interview2,
    gallery: [
      { type: 'image', src: 'https://images.pexels.com/photos/3756165/pexels-photo-3756165.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Interview Session' },
      { type: 'image', src: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Panel Discussion' },
      { type: 'video', src: 'https://www.w3schools.com/html/mov_bbb.mp4', poster: 'https://images.pexels.com/photos/3756165/pexels-photo-3756165.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Interview Highlight' },
    ],
  },
];

// ---------------------------------------------------------------------------
// EVENTS — event curation, workshops, experiential & brand activations
// ---------------------------------------------------------------------------

export const eventsIntro = {
  eyebrow: 'Events',
  title: 'Creating Experiences. Bringing People Together.',
  subtitle: 'Event curation, corporate events, launches, celebrations, workshops, conferences and experiential events.',
};

export const eventsWorkshops: WorkshopCategory[] = [
  {
    id: 'food-workshops',
    title: 'Food Workshops',
    coverImage: '',
    video: Foodworkshop,
    gallery: [
      { type: 'image', src: 'https://images.pexels.com/photos/37646/pexels-photo-37646.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Culinary Workshop' },
      { type: 'image', src: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Cooking Session' },
      { type: 'image', src: 'https://images.pexels.com/photos/1126756/pexels-photo-1126756.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Food Presentation' },
    ],
  },
  {
    id: 'art-workshops',
    title: 'Art Workshops',
    coverImage: '',
    video: Artworkshop,
    gallery: [
      { type: 'image', src: 'https://images.pexels.com/photos/1762862/pexels-photo-1762862.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Art Workshop' },
      { type: 'image', src: 'https://images.pexels.com/photos/2859724/pexels-photo-2859724.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Painting Session' },
      { type: 'image', src: 'https://images.pexels.com/photos/1114425/pexels-photo-1114425.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Creative Expression' },
    ],
  },
  {
    id: 'public-speaking',
    title: 'Public Speaking Workshops',
    coverImage: '',
    video: Publicspeaking1,
    gallery: [
      { type: 'image', src: 'https://images.pexels.com/photos/3756165/pexels-photo-3756165.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Public Speaking' },
      { type: 'image', src: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Workshop Session' },
    ],
  },
  {
    id: 'corporate-workshops',
    title: 'Corporate Workshops',
    coverImage: '',
    video: Publicspeaking,
    gallery: [
      { type: 'image', src: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Corporate Training' },
      { type: 'image', src: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800', caption: 'Team Building' },
    ],
  },
];

export const eventsFeaturedClient = {
  name: 'Barclays',
  logo: barclays,
  description: 'Facilitated leadership and communication workshops for Barclays teams.',
};

export const eventsClients: ClientCard[] = [
  {
    id: 'happiness-deli',
    name: 'Happiness Deli',
    image: deli,
    description: 'A lifestyle brand focused on curating joyful experiences across Delhi.',
    caseStudy:
      'Helped Happiness Deli scale their event portfolio by 3x through targeted digital campaigns and strategic influencer partnerships.',
  },
  {
    id: 'abk-media',
    name: 'ABK Media',
    video: abk,
    description: 'Red carpet event for Vietnamese film launch.',
    caseStudy:
      'Expanded their client base by 60% through PR placements in top-tier publications and media outreach strategy.',
  },
];

// ---------------------------------------------------------------------------
// PUBLISHING — content, PR, branding & editorial work
// ---------------------------------------------------------------------------

export const publishingIntro = {
  eyebrow: 'Publishing',
  title: 'Stories That Inform. Ideas That Connect.',
  subtitle: 'Newsletters, corporate publications, editorial content, books, digital publications, content development and communication.',
};

export const publishingServices = ['Business Development', 'Print & Publishing Content', 'PR & Media Outreach'];

export const publishingClients: ClientCard[] = [
  {
    id: '99-pancakes',
    name: '99 Pancakes',
    image: pancake,
    description: 'A popular food chain known for its creative pancake offerings.',
    caseStudy:
      'Drove 40% footfall increase through local SEO, social media engagement, and community event collaborations.',
  },
];

// ---------------------------------------------------------------------------
// ABOUT — bio, milestones & languages
// NOTE: figures and career details below are placeholders drafted from notes
// and are clearly marked [confirm] — replace with verified copy before publishing.
// ---------------------------------------------------------------------------

export const aboutData = {
  eyebrow: 'About Komal',
  title: 'The Woman Behind the Mic',
  bio: [
    'A performer at heart and a communicator by profession, Komal Sheth has been commanding stages since [confirm: starting age/year].',
    '[Add education, early media journey — radio, television, live events — and how it led to corporate hosting and entertainment.]',
  ],
  stats: [
    { value: '[confirm]+', label: 'Years' },
    { value: '[confirm]+', label: 'Events' },
    { value: '[confirm]', label: 'Languages' },
    { value: 'Pan-India', label: 'Experience' },
  ],
  statsNote: 'Figures above are placeholders — confirm exact numbers before publishing.',
  milestones: [
    'Ram Avatar Puraskar [confirm award details]',
    'Featured in India Today as an upcoming young anchor [confirm]',
    'Radio hosting experience [confirm stations / years]',
    'Extensive live event hosting experience [confirm scale / reach]',
    'Media and documentary work [confirm titles]',
    'IPL voice-over / update work [confirm]',
  ],
  languages: ['English', 'Hindi', 'Gujarati', 'Bengali'],
  languagesNote: 'Confirm exact language list before publishing.',
  languagesCaption: 'Comfortable engaging diverse audiences across cultures, regions and event formats.',
};

// ---------------------------------------------------------------------------
// TESTIMONIALS
// ---------------------------------------------------------------------------

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Riya Mehta',
    designation: 'Event Director, Luxe Events',
    photo: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    review:
      'Komal brought an unmatched energy to our gala. Her ability to engage the audience while maintaining elegance is truly rare. Every moment felt effortless.',
  },
  {
    id: '2',
    name: 'Arjun Kapoor',
    designation: 'Marketing Head, 99 Pancakes',
    photo: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    review:
      'Her digital marketing strategy transformed our brand presence. We saw measurable growth within weeks. Komal understands both the creative and analytical side.',
  },
  {
    id: '3',
    name: 'Natasha Singh',
    designation: 'Founder, Happiness Delhi',
    photo: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    review:
      'Working with Komal on our brand strategy was a game-changer. She brings clarity, creativity, and commitment to every project she touches.',
  },
  {
    id: '4',
    name: 'Vikram Desai',
    designation: 'VP, Barclays India',
    photo: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200',
    review:
      'The corporate workshop she facilitated was insightful and engaging. Our team left with real, actionable takeaways. Highly recommended.',
  },
];

// ---------------------------------------------------------------------------
// CONTACT
// ---------------------------------------------------------------------------

export const contactData = {
  email: 'komalsheth14@gmail.com',
  whatsapp: 'https://wa.me/919999999999',
  linkedin: 'https://linkedin.com/in/komalsheth',
};

export const contactCopy = {
  eyebrow: 'Get in Touch',
  title: "Let's Create a Moment Worth Remembering.",
  subtitle:
    "Looking for a presenter who can own the stage, engage your audience and keep your event flowing seamlessly? Let's talk.",
  ctaPrimary: 'Book Komal',
  ctaSecondary: 'Enquire Now',
};

export const trustedBrands = [
  'Barclays',
  'Happiness Deli',
  '99 Pancakes',
  'Phoenix Marketcity',
  'Radio One',
  'JKS Jewels',
  'Citibank Gold',
  'American School of Bombay',
  'Lions Club',
  'Faurecia',
];

export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Presenting', href: '#presenting' },
  { label: 'Events', href: '#events' },
  { label: 'Publishing', href: '#publishing' },
  { label: 'On Camera', href: '#on-camera' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];
