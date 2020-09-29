import { Component, OnInit, Input } from '@angular/core';
import { ILinkActivityInfoResponse, IActivityDayStatusCount } from '@app/main/models/productResource.model';

@Component({
  selector: '[app-link-activity-row]',
  templateUrl: './link-activity-row.component.html',
  styleUrls: ['./link-activity-row.component.scss']
})
export class LinkActivityRowComponent implements OnInit {
  @Input() linkActivityInfo: ILinkActivityInfoResponse;
  constructor() { }
  goodPosition: boolean = false;
  warnPosition: boolean = false;
  dangPosition: boolean = false;;
  ngOnInit(): void {
    var success = this.successStatusCount(this.linkActivityInfo.activityDayInfo.activityDayByStatus);
    var successPer = (this.linkActivityInfo.activityDayInfo.count / 100) * 75;
    var warnPer = (this.linkActivityInfo.activityDayInfo.count / 100) * 50;
    if (success >= successPer)
      this.goodPosition = true;
    else
      if (success >= warnPer)
        this.warnPosition = true;
      else
        this.dangPosition = true;
  }
  showErrorDetails: boolean = false;
  successStatusCount(status: IActivityDayStatusCount[]) {
    var f = status.find(t => t.status.toLowerCase() == "success")?.count | 0;
    return f;
  }
}
