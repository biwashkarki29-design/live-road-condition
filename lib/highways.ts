export interface HighwayInfo {
  slug: string;
  name: string;
  description: string;
  closureHistory: string;
  qualityRating: string;
  averageTravelTime: string;
  featuredSection: string;
  highlights: string[];
}

export const highways: HighwayInfo[] = [
  {
    slug: 'prithvi',
    name: 'Prithvi Highway',
    description: 'Kathmandu–Pokhara arterial highway with frequent landslide risk during monsoon.',
    closureHistory: '7 closures in the last 12 months, mainly near Mugling and Narayanghat.',
    qualityRating: 'Fair',
    averageTravelTime: '6 hr 15 min',
    featuredSection: 'Mugling–Narayanghat',
    highlights: ['Landslide-prone slopes', 'Heavy tourist and truck traffic', 'Frequent monsoon disruptions'],
  },
  {
    slug: 'arniko',
    name: 'Arniko Highway',
    description: 'Link between Kathmandu and the Chinese border at Kodari, with steep hill sections.',
    closureHistory: '4 partial closures due to rockfall and maintenance.',
    qualityRating: 'Good',
    averageTravelTime: '7 hr 30 min',
    featuredSection: 'Kathmandu–Kodari',
    highlights: ['Mountainous terrain', 'Border access route', 'Seasonal weather risk'],
  },
  {
    slug: 'bp',
    name: 'BP Highway',
    description: 'Alternative east–west link connecting Pathalaiya and Bardibas via the lowlands.',
    closureHistory: '3 delays from construction and river flooding.',
    qualityRating: 'Good',
    averageTravelTime: '5 hr 10 min',
    featuredSection: 'Pathalaiya–Hetauda',
    highlights: ['Newer highway', 'Heavy freight route', 'Intermodal connectivity'],
  },
  {
    slug: 'siddhartha',
    name: 'Siddhartha Highway',
    description: 'Road between Pokhara and Bhairahawa, serving tourism and agriculture traffic.',
    closureHistory: '5 short-term closures for repairs and landslide clearance.',
    qualityRating: 'Fair',
    averageTravelTime: '7 hr 45 min',
    featuredSection: 'Pokhara–Bhairahawa',
    highlights: ['Tourism corridor', 'River crossings', 'Ongoing upgrades'],
  },
  {
    slug: 'tribhuvan',
    name: 'Tribhuvan Highway',
    description: 'Older Kathmandu–Birgunj road, often slower but useful as an alternate route.',
    closureHistory: '6 closures due to bridge work and washed-out sections.',
    qualityRating: 'Fair',
    averageTravelTime: '8 hr 20 min',
    featuredSection: 'Kathmandu–Birgunj old road',
    highlights: ['Scenic alternate', 'Local traffic', 'Seasonal river impacts'],
  },
  {
    slug: 'mahendra',
    name: 'Mahendra Highway',
    description: 'East–West highway across southern Nepal, the country’s longest route.',
    closureHistory: '8 incidents due to flooding, accidents, and maintenance.',
    qualityRating: 'Mixed',
    averageTravelTime: '12 hr 00 min',
    featuredSection: 'Bardibas–Janakpur',
    highlights: ['Cross-country route', 'High freight volume', 'River flood zones'],
  },
];
