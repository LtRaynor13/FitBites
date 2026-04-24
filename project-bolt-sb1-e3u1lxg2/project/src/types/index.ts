export type Category = 'bubble-tea' | 'waffles' | 'galletas' | 'muffins' | 'shakes';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  tag?: string;
}

export type UserRole = 'cliente' | 'administrador';

export interface User {
  name: string;
  email: string;
  role: UserRole;
}
