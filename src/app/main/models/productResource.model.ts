export class IProductResourceRequest {
    specificationReferenceId: string;
    providerReferenceId: string;
    urls: string[];
}
export class ILinkActivityInfoResponse {
    productName:string;
    brandName:string;
    categoryName:string;
    linkReferenceId: string;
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
