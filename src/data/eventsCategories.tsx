import { CalendarDays } from 'lucide-react';
import type { ExplorerCategory } from '../components/CategoryExplorer';
import vasconLogo from '../assets/vascon.png';
import duroshoxLogo from '../assets/duroshox.png';
import thaiLogo from '../assets/thia.png';
import americanSchoolLogo from '../assets/american school.png';
import jksLogo from '../assets/jks.jpg';
import radioOneLogo from '../assets/Radio one.png';
import barclaysLogo from '../assets/barclayss.jpg';
import craftCouncilLogo from '../assets/craft council.jpg';
import thoughtShopLogo from '../assets/thoughtshop.png';
import lionsClubLogo from '../assets/lions club.png';
import liveLifeLogo from '../assets/Live life.png';
import faureciaLogo from '../assets/faurecia.png';
import rathodLogo from '../assets/rathod.jpg';
import marketcityLogo from '../assets/marketcity.png';
import cedrusLogo from '../assets/cedrus.jpg';
import citigoldLogo from '../assets/citigold.png';

/** Event/workshop client work — surfaced inside the Events section. */
export const eventsExplorerCategories: ExplorerCategory[] = [
  {
    id: 'events',
    title: 'Events',
    icon: <CalendarDays size={20} strokeWidth={1.5} />,
    subcategories: [
      'Interviews & Internal Event Hosting / Podcast',
      'Communication Workshops',
      'Hosting and Gifting',
      'CSR',
    ],
    brands: [
      { name: 'Vascon', logo: vasconLogo },
      { name: 'Duroshox', logo: duroshoxLogo },
      { name: 'Thai Consults', logo: thaiLogo },
      { name: 'American School of Bombay', logo: americanSchoolLogo },
      { name: 'JKS Jewels', logo: jksLogo },
      { name: 'Radio One', logo: radioOneLogo },
      { name: 'Barclays', logo: barclaysLogo },
      { name: 'Crafts Council of Karnataka', logo: craftCouncilLogo },
      { name: 'Thought Shop Foundation', logo: thoughtShopLogo },
      { name: 'Lions Club', logo: lionsClubLogo },
      { name: 'Live Life Love Life Charity Auctions', logo: liveLifeLogo },
      { name: 'Faurecia', logo: faureciaLogo },
      { name: 'Rathod Jewellers', logo: rathodLogo },
      { name: 'Phoenix Marketcity', logo: marketcityLogo },
      { name: 'Cedrus Wealth Management', logo: cedrusLogo },
      { name: 'Citibank Gold', logo: citigoldLogo },
    ],
  },
];
