
export const SITE_CONFIG = {
  name: 'MaintenX',
  title: 'CleanHome - Fresh & Bright Cleaning Services',
  description: 'Transform your living space with our premium green cleaning services. We bring the sparkle back to your home using safe, non-toxic ingredients.',
  author: 'CleanHome Inc.',
  year: '2023',
  contact: {
    phone: '+91 9821166303',
    email: 'manju@shivanshgroups',
address: 'Shop No. 2, Shivansh Groups, Sarfabad Village, Sector 73, Noida, Uttar Pradesh – 201216, India'
  },
  social: {
    facebook: '#',
    twitter: '#',
    instagram: '#',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Our Clients', href: '/clients' },
  { label: 'About Us', href: '/about' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Contact Us', href: '/contact' },
] as const;
