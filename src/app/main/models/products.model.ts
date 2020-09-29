export class IProduct {
  referenceId: string;
  name: string;
  brandName: string;
  categoryName: string;
  isActive?: boolean;
}

export class IProductForAdd {
  name: string;
  brandName: string;
  categoryName: string;
}