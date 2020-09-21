export class IProductResourceRequest {
    productReferenceId: string;
    specificationReferenceId: string;
    providerReferenceId: string;
    urls: string[];
}
export class ILinkActivityInfoResponse {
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
