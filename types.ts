export interface Trip {
    id: string;
    title: string;
    location: string;
    date: string;
    image: string;
    category: 'AI' | 'Design' | 'Business' | 'Tech';
    price: string;
  }
  
  export interface NavItem {
    label: string;
    href: string;
  }