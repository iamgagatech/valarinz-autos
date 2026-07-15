import type { Service } from '@/types';

export const SERVICES: Service[] = [
  {
    id: 'sales',
    title: 'Volvo Sales',
    icon: 'FiTruck',
    description:
      'Curated inventory of pre-owned Volvo models — XC90, XC60, S90 and more. Every car inspected, every history verified.',
    link: '/inventory',
    linkLabel: 'Browse Inventory',
  },
  {
    id: 'servicing',
    title: 'Volvo Servicing',
    icon: 'FiTool',
    description:
      'Expert Volvo diagnostics, maintenance, and repairs. We know Volvo engineering better than anyone in Ojodu.',
    link: '/contact',
    linkLabel: 'Book a Service',
  },
  {
    id: 'consultancy',
    title: 'Maintenance Consultancy',
    icon: 'FiBookOpen',
    description:
      "Not sure about that warning light? Get expert Volvo advice — even if you didn't buy from us.",
    link: 'https://wa.me/2347040960681',
    linkLabel: 'Ask Val',
    isExternal: true,
  },
];
