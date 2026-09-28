import { Compass, Globe, BookOpen, Megaphone } from 'lucide-react';
import type { ExplorerCategory } from '../components/CategoryExplorer';
import happinessDeliLogo from '../assets/Happiness Deli.png';
import heermanakLogo from '../assets/Heermanak.png';
import avichalLogo from '../assets/avichal.jpg';
import limcaLogo from '../assets/Limca.jpg';
import radioOneLogo from '../assets/Radio one.png';
import thoughtShopLogo from '../assets/thoughtshop.png';

/** PR, branding, content & print work — surfaced inside the Publishing section. */
export const publishingExplorerCategories: ExplorerCategory[] = [
  {
    id: 'brand-strategy-pr',
    title: 'Brand Strategy & PR',
    icon: <Compass size={20} strokeWidth={1.5} />,
    subcategories: [
      'Personal & Business Branding',
      'Content Strategy & Publishing',
      'Brand Storytelling',
    ],
    brands: [
      { name: 'Happiness Deli', logo: happinessDeliLogo },
      { name: "Heeramaneck's and Sons", logo: heermanakLogo },
      { name: 'Vikesh Shah' },
      { name: 'Sonal Holland' },
      { name: 'Vritti Avichal Published Books', logo: avichalLogo },
    ],
  },
  {
    id: 'website-content',
    title: 'Website Content',
    icon: <Globe size={20} strokeWidth={1.5} />,
    subcategories: ['Founder Stories & Company Narratives'],
    brands: [
      { name: 'Kalindi Kilachand & Associates' },
      { name: 'JKS Jewels' },
      { name: 'Komal Creation Jewellery Store' },
      { name: 'Maharashtra Chamber of Commerce, Pune' },
    ],
  },
  {
    id: 'printing-publishing',
    title: 'Printing & Publishing',
    icon: <BookOpen size={20} strokeWidth={1.5} />,
    subcategories: [
      'Coffee Table Book',
      'Writing and Editing',
      'Editorial Planning and Proofreading',
    ],
    brands: [
      { name: 'Vritti Avichal Published Books', logo: avichalLogo },
      { name: 'Limca Book of Record Holder', logo: limcaLogo },
    ],
  },
  {
    id: 'media-content',
    title: 'Media Content',
    icon: <Megaphone size={20} strokeWidth={1.5} />,
    subcategories: ['Speech, Presentation & Keynote Writing', 'Media Collab'],
    brands: [
      { name: 'Radio One', logo: radioOneLogo },
      { name: 'BeGlamrs' },
      { name: 'Vygr Media' },
      { name: 'ThoughtShop Foundation', logo: thoughtShopLogo },
      { name: 'Vaani Deaf Children Society' },
    ],
  },
];
