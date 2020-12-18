export class IProductResourceRequest {
  specificationReferenceId: string;
  urls: string[];
}
export class ILinkActivityInfoResponse {
  result: ILinkActivityInfo[];
  totalCount: number;
}

export class ILinkActivityInfo {
  specificationName: string;
  brandName: string;
  categoryName: string;
  linkReferenceId: string;
  specificationReferenceId: string;
  providerName: string;
  url: string;
  createdBy: string;
  createdDate: Date;
  isActive: boolean;
  lastActivityDate: Date;
  lastActivityDescription: string;
  status: string;
  responseStatus: string;
  activityDayInfo: IActivityDayInfo;
  isReported:boolean;
  reportDate:string;
}
export class IActivityDayInfo {
  timeFrame: string;
  activityDayByStatus: IActivityDayStatusCount[];
  count: number;
}
export class IActivityDayStatusCount {
  status: string;
  count: number;
}
