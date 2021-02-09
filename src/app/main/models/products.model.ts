import { ISpecificationAttribute } from './specification.model';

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
  healthDetails: IKeyValue[];
  healthFinalResult: number;
}

export class IKeyValue {
  key: string;
  value: number;
}

export class IProductDetails {
  attributesNames: ISpecificationAttribute[];
  specifications: ISpecificationDetailsItem[];
}

export class ISpecificationDetailsItem {
  referenceId: string;
  editionReferenceId: string;
  editionName: string;
  editionAveragePrice: string;

  specificationReferenceId: string;
  specificationName: string;
  specificationAveragePrice: string;

  linksCount: number;
  successLinksCount: number;

  attributes: ISpecificationAttribute[];
}

export class IProductForAdd {
  name: string;
  brandName: string;
  categoryName: string;
}

export class DeleteProductRequest {
  referenceId: string;
  name: string;
}

export class RenameProductRequest {
  referenceId: string;
  oldName: string;
  newName: string;
}
