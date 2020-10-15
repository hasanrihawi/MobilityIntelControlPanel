export class IProductResourceRequest {
    specificationReferenceId: string;
    providerReferenceId: string;
    urls: string[];
}
export class ILinkActivityInfoResponse {
    result: ILinkActivityInfo[];
    totalCount: number;
}

export class ILinkActivityInfo {
    specificationName:string;
    brandName:string;
    categoryName:string;
    linkReferenceId: string;
    specificationReferenceId: string;
    providerName: string;
    url: string;
    createdDate: Date;
    isActive:boolean;
    lastActivityDate : Date;
    status: string;
    responseStatus: string;
    activityDayInfo: IActivityDayInfo;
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

