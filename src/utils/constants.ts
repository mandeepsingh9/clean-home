export const STATS = [
  {
    icon: 'business_center',
    color: 'text-primary',
    label: 'Projects Completed',
    value: '150+',
  },
  {
    icon: 'verified',
    color: 'text-green-500',
    label: 'Client Retention',
    value: '98%',
  },
  {
    icon: 'groups',
    color: 'text-secondary',
    label: 'Trained Staff',
    value: '150+',
  },
  {
    icon: 'calendar_today',
    color: 'text-amber-500',
    label: 'Years of Experience',
    value: '10+',
  },
] as const;

export const SERVICES = [
  {
    title: 'Home Deep Cleaning',
    description: 'Complete sanitization reaching every nook. Perfect for move-ins or seasonal refreshes.',
    image: '/images/services/deep-cleaning.png',
    imageAlt: 'Professional cleaner vacuuming a beige sofa in a bright room',
  },
  {
    title: 'Kitchen & Bathroom',
    description: 'Intensive degreasing and descaling to ensure your most used spaces are hygienic.',
    image: '/images/services/kitchen-bathroom.png',
    imageAlt: 'Sparkling clean modern bathroom with white tiles and mirror',
  },
  {
    title: 'Sofa & Carpet Care',
    description: 'Deep shampooing and steam cleaning to remove stubborn stains and allergens.',
    image: '/images/services/sofa-carpet.png',
    imageAlt: 'Close up of fabric sofa texture being cleaned with steam',
  },
] as const;
export const TIPS = [
  {
    icon: 'precision_manufacturing',
    iconColor: 'text-indigo-600',
    bgColor: 'bg-indigo-100 dark:bg-indigo-900/30',
    title: 'Advanced Cleaning Machinery',
    description:
      'We use ride-on scrubbers, high-pressure jet machines, and industrial vacuum systems for efficient and deep cleaning.',
  },
 
  {
    icon: 'smart_toy',
    iconColor: 'text-purple-600',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    title: 'Automated Cleaning Equipment',
    description:
      'Robotic scrubbers and automated machines deliver consistent results with minimal manual intervention.',
  },
  {
    icon: 'shield',
    iconColor: 'text-cyan-600',
    bgColor: 'bg-cyan-100 dark:bg-cyan-900/30',
    title: 'Hygiene & Safety Technology',
    description:
      'Electrostatic spraying and touch-free sanitation tools ensure superior hygiene in sensitive environments.',
  },
 
] as const;


export const FEATURES = [
  {
    icon: 'verified_user',
    title: 'Verified Professionals',
    description: 'Every cleaner undergoes a rigorous background check and training process.',
  },
  {
    icon: 'eco',
    title: 'Eco-Friendly Products',
    description: 'We use non-toxic, pet-safe, and biodegradable cleaning solutions.',
  },
  {
    icon: 'schedule',
    title: 'On-Time Guarantee',
    description: 'We value your time. If we are late, you get a discount on your next booking.',
  },
] as const;

export const BLOG_POSTS = [
  {
    category: 'Cleaning Guides',
    title: 'The Ultimate Spring Cleaning Checklist for 2024',
    description: "Don't miss a spot with our comprehensive guide to refreshing your home for the new season.",
    image: '/images/blog/spring-cleaning.png',
    imageAlt: 'Clean and organized home interior',
  },
  {
    category: 'Health & Wellness',
    title: '5 Benefits of Green Cleaning for Your Family',
    description: 'Why switching to eco-friendly products is the best decision for your health and the environment.',
    image: '/images/blog/green-cleaning.png',
    imageAlt: 'Eco-friendly cleaning products',
  },
  {
    category: 'Maintenance',
    title: 'How to Remove Red Wine Stains from Carpet',
    description: 'Accidents happen. Here is our professional step-by-step guide to saving your carpet.',
    image: '/images/blog/wine-stains.png',
    imageAlt: 'Carpet cleaning demonstration',
  },
] as const;

export const TESTIMONIALS = [
  {
    name: 'Sarah Jenkins',
    image: '/images/testimonoals/michael.png',
    rating: 5,
    text: 'The team was prompt, professional, and left my apartment looking brand new. The kitchen deep clean was worth every penny. Highly recommended!',
  },
  {
    name: 'Michael Chen',
    image: '/images/testimonoals/michael.png',
    rating: 4.5,
    text: 'Booked a sofa shampooing service. They removed stains I thought were permanent. Very courteous staff.',
  },
  {
    name: 'Priya Patel',
    image: '/images/testimonoals/image.png',
    rating: 5,
    text: "Reliable and efficient. I've used CleanHome for 6 months now for bi-weekly cleaning and they never disappoint.",
  },
] as const;


export const CONTACT_INFO = {
  phone: '(555) 123-4567',
  email: 'hello@cleanhome.com',
  address: '123 Clean Street, Suite 400',
  city: 'New York, NY 10001',
} as const;

export const SERVICE_TYPES = [
  { value: 'residential', label: 'Residential Cleaning' },
  { value: 'commercial', label: 'Commercial Cleaning' },
  { value: 'move-in-out', label: 'Move-in / Move-out' },
  { value: 'deep-clean', label: 'Deep Cleaning' },
  { value: 'eco-clean', label: 'Eco-Friendly Cleaning' },
] as const;


export const ALL_SERVICES = [
  {
    title: 'Corporate Office Cleaning',
    description: 'Boost productivity with a pristine workplace. We ensure desks, common areas, and meeting rooms are immaculate for your team, creating an environment that fosters success and wellbeing.',
    image: '/images/services/office-cleaning.png',
    icon: 'corporate_fare',
    badge: 'Top Rated',
    badgeColor: 'bg-primary',
    features: [
      'Workstation sanitation',
      'Tech-safe dusting',
      'Carpet deep extraction',
      'Breakroom sterilization',
    ],
    category: 'featured',
    buttonText: 'Get Office Quote',
  },
  {
    title: 'Hotel Cleaning Services',
    description: 'Deliver a 5-star guest experience. Our comprehensive housekeeping solutions handle everything from lobbies to rapid room turnover, ensuring impeccable standards at every touchpoint.',
    image: '/images/services/hotel-cleaning.png',
    icon: 'hotel',
    badge: 'Specialized',
    badgeColor: 'bg-secondary',
    features: [
      'Rapid turnover',
      'Linen management',
      'Lobby polishing',
      'Amenity restocking',
    ],
    category: 'featured',
    buttonText: 'Get Hotel Quote',
  },
  {
    title: 'Sofa & Upholstery Cleaning',
    description: 'Revitalize your furniture with deep fabric cleaning that removes stains, dust mites, and allergens. We use fabric-safe detergents and extraction methods to extend the life of your upholstery.',
    image: '/images/services/sofa-cleaning.png',
    category: 'standard',
  },
  {
    title: 'Floor Cleaning Services',
    description: 'Professional scrubbing, buffing, and polishing for all floor types, restoring shine and hygiene. Whether it\'s marble, hardwood, or tile, our expert team brings back the original luster.',
    image: '/images/services/floor-cleaning.png',
    category: 'standard',
  },
  {
    title: 'Residential & Society Cleaning',
    description: 'Complete cleaning solutions for homes and housing societies, including common areas and individual units. We offer customized packages for routine maintenance and deep cleaning.',
    image: '/images/services/residential-cleaning.png',
    category: 'standard',
  },
  {
    title: 'Hospital & Healthcare Cleaning',
    description: 'Specialized medical-grade cleaning adhering to strict sanitation protocols for clinics and hospitals. We focus on cross-contamination prevention and high-touch surface disinfection.',
    image: '/images/services/hospital-cleaning.png',
    category: 'standard',
  },
  {
    title: 'Chair Cleaning Services',
    description: 'Deep cleaning for office chairs and dining chairs to remove dirt, stains, and accumulated dust. Enhance the look of your seating and improve hygiene with our extraction process.',
    image: '/images/services/chair-cleaning.png',
    category: 'standard',
  },
  {
    title: 'Farmhouse Cleaning Services',
    description: 'Comprehensive deep cleaning for large properties and farmhouses, inside and out. From dusting high ceilings to cleaning outdoor patios, we cover every corner of your retreat.',
    image: '/images/services/farmhouse-cleaning.png',
    category: 'standard',
  },
  {
    title: 'Park Cleaning Services',
    description: 'Public and private park maintenance, litter removal, and pathway cleaning services. We help maintain clean, safe, and welcoming outdoor recreational spaces for the community.',
    image: '/images/services/park-cleaning.png',
    category: 'standard',
  },
] as const;




export const WHY_CHOOSE = [
  {
    icon: 'corporate_fare',
    title: 'Customized Plans',
    description: "We don't do one-size-fits-all. We build a cleaning schedule and checklist that matches your specific facility needs and budget.",
    link: 'See options',
  },
  {
    icon: 'engineering',
    title: 'Professional Equipment',
    description: 'We bring industrial-grade HEPA vacuums, electrostatic sprayers, and specialized tools to ensure the deepest clean possible.',
    link: 'Our tech',
  },
  {
    icon: 'verified',
    title: 'Reliability Guaranteed',
    description: 'Dedicated account managers, consistent crews, and rigorous quality checks mean you never have to worry about cleaning again.',
    link: 'Learn more',
  },
] ;

export const SERVICE_PROCESS = [
  {
    icon: 'assignment_add',
    title: 'Site Assessment',
    description: 'We tour your facility to identify specific needs, high-traffic zones, and security protocols.',
    step: 1,
  },
  {
    icon: 'fact_check',
    title: 'Custom Proposal',
    description: 'Receive a detailed plan outlining scope, frequency, and transparent pricing tailored to your budget.',
    step: 2,
  },
  {
    icon: 'auto_awesome',
    title: 'Excellence Delivery',
    description: 'Our uniformed team executes the plan with regular quality audits to ensure standards are met.',
    step: 3,
  },
] ;


export const CLIENTS = [
  {
    name: 'Hotel Iqbal',
    location: 'Patyala',
    category: 'Hospitality',
    icon: 'hotel',
    color: 'sky',
    tag: 'Hospitality',
  },
  {
    name: 'Ramada',
    location: 'Chain Hotel',
    category: 'Luxury Stay',
    icon: 'apartment',
    color: 'emerald',
    tag: 'Luxury Stay',
  },
  {
    name: 'The Clarion Inn',
    location: 'Hospitality',
    category: 'Premium Hotel',
    icon: 'bed',
    color: 'sky',
    tag: 'Premium Hotel',
  },
  {
    name: 'The Royal',
    location: 'Banquet',
    category: 'Event Space',
    icon: 'king_bed',
    color: 'amber',
    tag: 'Event Space',
  },
  {
    name: 'KDM Hotel',
    location: 'Hospitality',
    category: 'Full Service',
    icon: 'room_service',
    color: 'purple',
    tag: 'Full Service',
  },
  {
    name: 'V3S Mall',
    location: 'Retail',
    category: 'Commercial Complex',
    icon: 'storefront',
    color: 'teal',
    tag: 'Commercial Complex',
  },
  {
    name: 'Hyundai',
    location: 'Sector 63',
    category: 'Corporate Showroom',
    icon: 'directions_car',
    color: 'blue',
    tag: 'Corporate Showroom',
  },
  {
    name: 'Kalpataru Vista',
    location: 'Residential',
    category: 'Society Complex',
    icon: 'holiday_village',
    color: 'rose',
    tag: 'Society Complex',
  },
  {
    name: 'Jindal Polo',
    location: 'Farm House',
    category: 'Private Estate',
    icon: 'fence',
    color: 'lime',
    tag: 'Private Estate',
  },
  {
    name: 'Silver State',
    location: 'Corporate',
    category: 'Office Building',
    icon: 'business_center',
    color: 'slate',
    tag: 'Office Building',
  },
] as const;

export const FEATURED_REVIEWS = [
  {
    name: 'Amit Verma',
    service: 'Corporate Office Cleaning',
    image: null,
    initials: 'AV',
    rating: 5,
    text: 'We outsourced our office facility management to this team and the difference is clearly visible. Hygiene standards, punctuality, and professionalism are top-notch.',
    date: '3 days ago',
  },
  {
    name: 'Neha Kapoor',
    service: 'Hospital & Healthcare Cleaning',
    image: null,
    initials: 'NK',
    rating: 5,
    text: 'Their hospital cleaning protocols are excellent. The staff follows proper hygiene, PPE usage, and safety guidelines consistently.',
    date: '1 week ago',
  },
  {
    name: 'Rohit Sharma',
    service: 'Residential Society Management',
    image: null,               
    initials: 'RS',
    rating: 5,
    text: 'We have been using their facility management services for our society for over 6 months. The team is responsive, disciplined, and well-managed.',
    date: '2 weeks ago',
  },
] as const;


export const LATEST_REVIEWS = [
  { 
    name: 'Sandeep M.', 
    image:null, 
    initials: 'SM', 
    service: 'Corporate Facility Services', 
    rating: 5, 
    text: 'Consistent service quality and excellent coordination. Our office floors and common areas are always well maintained.' 
  },
  { 
    name: 'Pooja K.', 
    image: null, 
    service: 'Deep Cleaning – Commercial Space', 
    initials: 'PK',
    rating: 5, 
    text: 'The deep cleaning was handled very professionally with modern equipment. Management was satisfied with the outcome.' 
  },
  { 
    name: 'Anil W.',
    image: null,  
    initials: 'AW', 
    service: 'Office Cleaning', 
    rating: 4, 
    text: 'Reliable team with good supervision. Slightly premium pricing but service quality justifies it.' 
  },
  { 
    name: 'Kavita G.', 
    image: null, 
    service: 'Hospital Housekeeping', 
    rating: 5, 
    initials: 'KG',
    text: 'Excellent attention to hygiene and sanitation. The staff is trained and well monitored.' 
  },
  { 
    name: 'Rahul M.', 
    initials: 'RM', 
    service: 'Facility Management – IT Park', 
    image: null, 
    rating: 5, 
    text: 'Their team understands large facilities very well. Cleaning schedules and staff discipline are impressive.' 
  },
  { 
    name: 'Deepak K.', 
    initials: 'DK', 
    service: 'Move-in Facility Setup', 
    image: null, 
    rating: 4.5, 
    text: 'Good execution and quick issue resolution. They even revisited the site to ensure everything met our standards.' 
  },
] as const;


export const RATING_DISTRIBUTION = [
  { stars: 5, percent: 82 },
  { stars: 4, percent: 14 },
  { stars: 3, percent: 3 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 0 },
] as const;
