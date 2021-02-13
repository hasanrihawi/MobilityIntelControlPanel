export class ILinkInfoResponse {
  result: ILinkInfo[];
  totalCount: number;
}

export class ILinkInfo {
  specificationName: string;
  brandName: string;
  categoryName: string;
  referenceId: string;
  forceRead:boolean;
  linkReferenceId: string;
  specificationReferenceId: string;
  providerName: string;
  url: string;
  createdBy: string;
  createdDate: Date;
  isActive: boolean;
  isReported: boolean;
  lastDate: Date;
  lastDescription: string;
  status: string;
  responseStatus: string;
  lastCall: string;
  lastStatus: string;
  lastActivityDescription: string;
}
