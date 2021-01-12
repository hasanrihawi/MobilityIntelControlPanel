export class IProductResponce {
  result: IProduct[];
  totalCount: number;
}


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

export class DeleteProductRequest{
  referenceId: string;
  name: string;
}

export class RenameProductRequest{
  referenceId: string;
  oldName: string;
  newName: string;
}

