
export type ProductType = 'physical' | 'digital';

export interface Product {
  id: string;
  name: string;
  nameAr: string;
  price: number;
  description: string;
  descriptionAr: string;
  image: string;
  category: string;
  type: ProductType;
  stock: number;
  rating: number;
  vendor: string;
}

export interface Order {
  id: string;
  customerName: string;
  total: number;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  items: number;
}

export type ViewType = 'store' | 'admin' | 'product-detail' | 'architecture';
export type Language = 'en' | 'ar';

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'vendor' | 'customer';
  name: string;
}
