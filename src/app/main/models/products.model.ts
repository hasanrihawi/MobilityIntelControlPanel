export class IProduct {
  referenceId: string;
  name: string;
  brand: string;
  category: string;
  isActive?: boolean;
}

export class IProductForAdd {
  name: string;
  brand: string;
  category: string;
}