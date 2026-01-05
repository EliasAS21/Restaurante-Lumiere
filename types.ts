export type Page = 'home' | 'menu' | 'gallery' | 'location' | 'galeria';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tags?: string[]; // e.g., 'GF', 'V', 'Raw'
  category: 'starters' | 'mains' | 'grill' | 'desserts';
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'ambiance' | 'food' | 'cocktails' | 'behind-scenes';
  size: 'portrait' | 'landscape' | 'square' | 'tall';
}

export interface StaffMember {
  name: string;
  role: string;
  description: string;
  image: string;
}