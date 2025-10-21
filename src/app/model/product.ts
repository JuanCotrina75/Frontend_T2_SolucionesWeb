export class Product {
  idProduct?: number;
  name: string;
  description: string;
  presentation: string;
  unitPrice: number;
  stock: number;
  expired: string;
  category: { idCategory: number }; // Solo el ID
  family: { idFamily: number };     // Solo el ID
  laboratory: { idLaboratory: number }; // Solo el ID
}

