export const ticketTiers = [
  {
    id: 1,
    name: 'Bronze Pass',
    price: 150,
    description: 'Perfect for casual foodies looking to explore local flavors and enjoy the vibe.',
    benefits: [
      'Access to all standard food stalls & trucks',
      'General admission to live music stages'
    ],
    isFeatured: false
  },
  {
    id: 2,
    name: 'Silver Pass',
    price: 350,
    description: 'The sweet spot. Enjoy curated tastings, shorter lines, and upgraded festival perks.',
    benefits: [
      'All Bronze Pass benefits included',
      '3 complimentary tasting coupons for select vendors',
      'Access to the dedicated fast-track entry lane',
    ],
    isFeatured: true 
  },
  {
    id: 3,
    name: 'Gold VIP Pass',
    price: 750,
    description: 'The ultimate culinary experience. Includes masterclasses, premium comfort, and lounge access.',
    benefits: [
      'All Silver Pass benefits included',
      'Full access to the exclusive VIP Lounge with private bars',
    ],
    isFeatured: false
  }
];
