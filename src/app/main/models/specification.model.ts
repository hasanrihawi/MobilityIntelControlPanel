export class ISpecification {
  productReferenceId: string;
  editionReferenceId: string;
  referenceId: string;
  name: string;
  createdDate: Date;
  productName: string;
  brandName: string;
  categoryName: string;
  attributes: ISpecificationAttribute[];
}

export class ISpecificationAttribute {
  attributeName: string;
  attributeValue: string;
  isEditionAttribute?: boolean;
}

export class ISpecificationRequest {
  productReferenceId: string;
  attributes: ISpecificationAttribute[];
}
