export class ISearchResponse<T> {
    result: T[];
    totalCount: number;
  }

  export class ISearchCriteria {
    take?: number;
    skip?: number;
    brandNames?: string[];
    referenceId?: string;
    productReferenceId?: string;
    categoryNames?: string[];
    specificationReferenceId?:string;
    productName?: string;
    editionName?: string;
    userName?: string;
    email?: string;
    businessName?: string;
    externalReferenceId?: string;
    minPrice?: number;
    maxPrice?: number;
    attributeCriteria?: IAttributeCriteria[];
    orderByCriteria?: IOrderByCriteria;
  }
  export class IAttributeCriteria {
    attributeKey: string;
    attributeValues: string[];
  }
  export class IOrderByCriteria {
    keyword: string;
    sortType: string;
  }
  