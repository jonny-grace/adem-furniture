export interface NavItem {
  name: string;
  href: string;
}

export interface Product {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  gradient: string;
}

export interface Benefit {
  title: string;
  description: string;
}

export interface GalleryImage {
  title: string;
  description: string;
  placeholder: string;
}

export interface ContactInfo {
  icon: React.ReactNode;
  title: string;
  value: string;
  link: string;
}
